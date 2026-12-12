/**
 * Prepare the shared Ottimo packages for a clean build.
 *
 * Aloe consumes @ottimo/contracts, @ottimo/engine/core and @ottimo/components
 * from sibling checkouts. Locally those checkouts normally exist next to this
 * repo, so the script is a no-op. In a clean checkout (for example Netlify,
 * which checks out only this repository), it clones the pinned commits from
 * site-rev.txt into a writable directory, builds them, and repoints
 * node_modules/@ottimo/* at the built output. The repos are public, so no
 * repository token is required.
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, symlinkSync, cpSync, writeFileSync } from 'node:fs'
import path from 'node:path'

const repoRoot = path.resolve(import.meta.dirname, '..')
const forced = process.env.NETLIFY === 'true' || Boolean(process.env.OTTIMO_SPLIT_DIR)
const siblingRoot = path.resolve(repoRoot, '..', 'ottimo-split')
const siblings = ['contracts', 'engine', 'components'].map((name) => path.join(siblingRoot, name))

if (!forced && siblings.every((dir) => existsSync(path.join(dir, 'package.json')))) {
  console.log('Site build prep: sibling shared packages found; skipping clean build prep.')
  process.exit(0)
}

if (!forced) {
  throw new Error(
    'Shared @ottimo packages were not found. Install the sibling checkouts under ../ottimo-split, ' +
      'or set NETLIFY=true / OTTIMO_SPLIT_DIR to prepare a clean build from site-rev.txt.',
  )
}

const splitRoot = process.env.OTTIMO_SPLIT_DIR ?? '/tmp/ottimo-split'
console.log('Site build prep: cloning the public repos without a token.')

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const git = process.platform === 'win32' && existsSync('C:/Program Files/Git/cmd/git.exe')
  ? 'C:/Program Files/Git/cmd/git.exe'
  : 'git'

const repos = {
  contracts: 'ottimosite/contracts',
  engine: 'ottimosite/engine',
  components: 'ottimosite/components',
}

function readRevisions(file) {
  return readFileSync(file, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'))
    .map((line) => {
      const [name, sha] = line.split(/\s+/)
      if (!name || !/^[0-9a-f]{40}$/.test(sha)) {
        throw new Error(`Invalid revision line in ${file}: ${line}`)
      }
      return { name, sha }
    })
}

function gitOutput(cwd, args) {
  return execFileSync(git, args, { cwd, encoding: 'utf8' }).trim()
}

function run(cwd, command, args) {
  const shell = process.platform === 'win32' && command.endsWith('.cmd')
  execFileSync(command, args, { cwd, stdio: 'inherit', shell })
}

function ensureRepo(name, sha) {
  const repo = repos[name]
  if (!repo) throw new Error(`Unknown shared repo ${name} in site-rev.txt`)

  const target = path.join(splitRoot, name)
  const gitDir = path.join(target, '.git')

  if (!existsSync(gitDir)) {
    mkdirSync(splitRoot, { recursive: true })
    const url = `https://github.com/${repo}.git`
    execFileSync(git, ['clone', '--quiet', url, target], { stdio: 'inherit' })
    run(target, git, ['checkout', '--quiet', sha])
  } else {
    const current = gitOutput(target, ['rev-parse', 'HEAD'])
    if (current !== sha) {
      run(target, git, ['fetch', '--quiet', '--all', '--prune'])
      run(target, git, ['reset', '--hard', sha])
      run(target, git, ['clean', '-fdx'])
    }
  }

  const actual = gitOutput(target, ['rev-parse', 'HEAD'])
  if (actual !== sha) {
    throw new Error(`${name} is at ${actual}, expected pinned ${sha}`)
  }
  return target
}

function installAndBuild(dir, buildScript = 'build') {
  if (!existsSync(path.join(dir, 'node_modules'))) {
    run(dir, npm, ['ci', '--no-audit', '--no-fund'])
  }
  run(dir, npm, ['run', buildScript])
}

function patchEsmRelativeExtensions(dir) {
  const dist = path.join(dir, 'dist')
  if (!existsSync(dist)) return

  const walk = (current) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      const full = path.join(current, entry.name)
      if (entry.isDirectory()) {
        walk(full)
        continue
      }
      if (!entry.name.endsWith('.js')) continue

      const source = readFileSync(full, 'utf8')
      const patched = source.replace(
        /(from\s+|import\s+)['"](\.{1,2}\/[^'"]+)['"]/g,
        (match, prefix, spec) =>
          /\.(js|json|node)$/.test(spec) ? match : `${prefix}'${spec}.js'`,
      )
      if (patched !== source) writeFileSync(full, patched)
    }
  }

  walk(dist)
}

function repointSharedPackages() {
  const modulesDir = path.join(repoRoot, 'node_modules', '@ottimo')
  if (!existsSync(modulesDir)) return

  for (const name of ['contracts', 'engine', 'components']) {
    const target = path.join(splitRoot, name)
    if (!existsSync(target)) continue

    const link = path.join(modulesDir, name)
    rmSync(link, { recursive: true, force: true })
    try {
      symlinkSync(target, link, 'dir')
    } catch (error) {
      // Windows may refuse symlinks without developer mode. Copy the built
      // package and its CSS entry instead; Netlify runs on Linux and uses symlinks.
      if (!['EPERM', 'EACCES', 'EXDEV'].includes(error.code)) throw error
      mkdirSync(link, { recursive: true })
      cpSync(path.join(target, 'package.json'), path.join(link, 'package.json'))
      cpSync(path.join(target, 'dist'), path.join(link, 'dist'), { recursive: true })
      const styles = path.join(target, 'src', 'styles')
      if (existsSync(styles)) {
        cpSync(styles, path.join(link, 'src', 'styles'), { recursive: true })
      }
    }
  }
}

mkdirSync(splitRoot, { recursive: true })

const shared = readRevisions(path.join(repoRoot, 'site-rev.txt'))
for (const { name, sha } of shared) {
  const dir = ensureRepo(name, sha)
  installAndBuild(dir)
  if (name === 'contracts') patchEsmRelativeExtensions(dir)
  console.log(`Prepared @ottimo/${name} at ${sha.slice(0, 7)}`)
}

repointSharedPackages()
console.log('Shared packages are built and repointed.')