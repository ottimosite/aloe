import { Link } from 'react-router-dom'
import { PageShell } from '../components/SiteLayout'

function Code({ children }: { children: string }) {
  return <pre><code>{children}</code></pre>
}

export function LocalSetupPage() {
  return (
    <PageShell>
      <section className="page-head">
        <p className="eyebrow">Local setup</p>
        <h1>Run Ottimo and the engine locally.</h1>
        <p className="lede">
          This is the developer setup for the Ottimo split: contracts, engine, components, API and app.
          It covers the local Supabase/Mailpit stack, the engine entry points, auditing a local site, and the
          failures that normally cost an afternoon.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/what">
            What Ottimo does
          </Link>
          <Link className="btn btn-secondary" to="/pricing">
            See pricing
          </Link>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Before you start</p>
          <h2>Prerequisites and repository layout.</h2>
        </div>
        <div className="grid two">
          <article className="panel">
            <h3>Toolchain</h3>
            <ul className="check-list">
              <li>Node 24 (<code>&gt;=24 &lt;25</code>). Node 26 may run locally but emits EBADENGINE; CI and Netlify use 24.</li>
              <li>npm with a lockfile-based install (<code>npm ci</code> in CI, <code>npm install</code> locally when dependencies change).</li>
              <li>Git.</li>
              <li>Docker Desktop or another Docker-compatible runtime for local Supabase.</li>
              <li>Playwright Chromium for E2E and browser work: <code>npx playwright install chromium</code>.</li>
            </ul>
          </article>
          <article className="panel">
            <h3>Repository map</h3>
            <ul className="check-list">
              <li><code>ottimosite/aloe</code> — this public site, cloned as <code>aloe</code>.</li>
              <li><code>ottimosite/ottimo</code> — app frontend, pages, client services, cloned as <code>ottimo-split/ottimo</code>.</li>
              <li><code>ottimosite/api</code> — Netlify functions, server services, Supabase migrations/tests, cloned as <code>ottimo-split/api</code>.</li>
              <li><code>ottimosite/contracts</code> — domain types, plans, URL helpers, cloned as <code>ottimo-split/contracts</code>.</li>
              <li><code>ottimosite/engine</code> — pure core and browser/runtime entry, cloned as <code>ottimo-split/engine</code>.</li>
              <li><code>ottimosite/components</code> — design system and primitives, cloned as <code>ottimo-split/components</code>.</li>
            </ul>
            <p className="muted">
              Clone into one parent folder so <code>aloe</code> sits beside <code>ottimo-split</code>: aloe's{' '}
              <code>file:../ottimo-split/…</code> dependencies and its build-prep script expect the shared packages
              at <code>../ottimo-split/contracts</code>, <code>../ottimo-split/engine</code> and{' '}
              <code>../ottimo-split/components</code>. Keep the sibling layout so <code>file:</code> dependencies
              resolve. If you move a checkout, update the dependency paths or use the documented override for the API.
            </p>
            <Code
              children={`git clone https://github.com/ottimosite/aloe.git\nmkdir ottimo-split\ngit clone https://github.com/ottimosite/contracts.git ottimo-split/contracts\ngit clone https://github.com/ottimosite/engine.git ottimo-split/engine\ngit clone https://github.com/ottimosite/components.git ottimo-split/components\ngit clone https://github.com/ottimosite/api.git ottimo-split/api\ngit clone https://github.com/ottimosite/ottimo.git ottimo-split/ottimo`}
            />
          </article>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="section-heading">
          <p className="eyebrow">1. Install and build</p>
          <h2>Build the shared packages before the apps that consume them.</h2>
        </div>
        <p>
          The shared packages are consumed through built <code>dist</code> output. Install and build them in
          dependency order: contracts, engine, components. Then install and typecheck the API, then the app.
        </p>
        <div className="grid two">
          <article className="panel">
            <h3>Shared packages</h3>
            <Code children={`cd ottimo-split/contracts\nnpm install\nnpm run build\nnpm test\nnpm run typecheck\n\ncd ../engine\nnpm install\nnpm run build\nnpm test\nnpm run typecheck\n\ncd ../components\nnpm install\nnpm run build\nnpm test\nnpm run typecheck`} />
            <p className="muted">The engine build emits both <code>dist/index.js</code> (browser/runtime) and <code>dist/core.js</code> (pure). The components build emits the design system and styles.</p>
          </article>
          <article className="panel">
            <h3>API and app</h3>
            <Code children={`cd ../api\nnpm install\nnpm run typecheck\nnpm test\n\ncd ../ottimo\nnpm install\nnpx playwright install chromium`} />
            <p className="muted">The API tests inject their storage and mock external HTTP, so they do not need live Supabase or Stripe credentials. The app build assembles API functions from the API checkout at <code>api-rev.txt</code>.</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">2. Local Supabase and Mailpit</p>
          <h2>Run the local data stack, then write local values.</h2>
        </div>
        <p>
          From the app repo, start the local Supabase stack. It runs Postgres, Auth, REST/Storage, Mailpit and Studio.
          The first start can take 15–20 minutes while it pulls images. <code>npm run setup:local</code> writes
          localhost Supabase values and a generated audit-worker secret into the app's ignored <code>.env</code>;
          it never points at production.
        </p>
        <div className="grid two">
          <article className="panel">
            <h3>Start and configure</h3>
            <Code children={`# from the app repo\nnpx supabase start\nnpm run setup:local\nnpm run dev`} />
            <ul className="check-list">
              <li>
                Start the full stack — <code>npx supabase db start</code> starts only Postgres, and{' '}
                <code>setup:local</code> cannot read the API URL, keys or Mailpit URL from it.
              </li>
              <li>App: <code>http://127.0.0.1:5173</code>.</li>
              <li>Functions: <code>http://127.0.0.1:9999</code> (proxied by the app).</li>
              <li>Supabase API: <code>http://127.0.0.1:54321</code>.</li>
              <li>Database: <code>127.0.0.1:54322</code> (Postgres — not a web page).</li>
              <li>Studio: <code>http://127.0.0.1:54323</code>.</li>
              <li>Mailpit: <code>http://127.0.0.1:54324</code>.</li>
            </ul>
          </article>
          <article className="panel">
            <h3>Rules that prevent the usual pain</h3>
            <ul className="check-list">
              <li>Never put production credentials in <code>.env</code>, and never commit <code>.env</code>. Local development uses the local Supabase URL and local keys only.</li>
              <li>Do not start a second Supabase project from the app root when the API checkout owns the running stack on <code>:54322</code>; use the API workdir or the app wrapper.</li>
              <li>Do not run two dev servers or two Supabase stacks for the same environment.</li>
              <li>Keep one dev terminal and one database stack; stop them deliberately.</li>
              <li>If Docker Desktop is paused, unpause it before starting Supabase.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="section-heading">
          <p className="eyebrow">3. Sign in and audit</p>
          <h2>Use Mailpit to complete a local sign-in, then audit a site.</h2>
        </div>
        <p>
          The app uses email sign-in, not a password. Open <code>http://127.0.0.1:5173/start</code>, enter a
          website and your email. Open Mailpit at <code>http://127.0.0.1:54324</code>, follow the verification
          link, then press Sign me in on <code>/auth/confirm</code>. You land on <code>/app/dashboard</code> with a
          workspace in the local database.
        </p>
        <ol className="process-list">
          <li>
            <span className="process-index">01</span>
            <div>
              <h3>Start the app</h3>
              <p>From the app repo: <code>npm run dev</code>. Open <code>http://127.0.0.1:5173</code>.</p>
            </div>
          </li>
          <li>
            <span className="process-index">02</span>
            <div>
              <h3>Request a sign-in link</h3>
              <p>Open <code>http://127.0.0.1:5173/start</code>, enter a website and your email, and submit. Check Mailpit at <code>http://127.0.0.1:54324</code> for the message.</p>
            </div>
          </li>
          <li>
            <span className="process-index">03</span>
            <div>
              <h3>Complete sign-in</h3>
              <p>Follow the verification link from Mailpit, then press Sign me in on <code>/auth/confirm</code>. You land on <code>/app/dashboard</code> with a workspace in the local database.</p>
            </div>
          </li>
          <li>
            <span className="process-index">04</span>
            <div>
              <h3>Add a site and start an audit</h3>
              <p>Add a local or public website you are allowed to audit, then start an audit. Use a small site or a few pages for the first run.</p>
            </div>
          </li>
          <li>
            <span className="process-index">05</span>
            <div>
              <h3>Read the result</h3>
              <p>Wait for the audit to finish. The report should show measured evidence, inferred interpretations, and unavailable items separately. If it fails, use the troubleshooting table below.</p>
            </div>
          </li>
        </ol>
        <p className="muted">
          The engine itself has no CLI. The app/API path is the runner: the API invokes the engine root entry, and
          the app imports only the pure core for presentation/comparison logic. To test engine logic directly, use
          its unit tests or import <code>@ottimo/engine/core</code> in a script; do not import the root entry into
          browser code.
        </p>
        <p className="muted">
          Why run locally? Hosted audits run under a 1024 MB function-memory ceiling, and heavy pages can fail there
          deterministically. A local audit uses your machine's full memory and stock Playwright Chromium, so it is
          the way to audit heavy sites and to prove engine changes. Local is for development and proof; it does not
          change what production can measure.
        </p>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">4. Engine entry points</p>
          <h2>Core is browser-free. The root entry is not.</h2>
        </div>
        <div className="grid two">
          <article className="panel">
            <h3><code>@ottimo/engine/core</code></h3>
            <ul className="check-list">
              <li>Pure analysis: actions, dependencies, lifecycle, prioritisation, aggregation, comparison, verification, scoring, health, web vitals, interaction pass, site intelligence, error mapping.</li>
              <li>No Playwright, no Node DNS, no filesystem.</li>
              <li>Used by React for presentation/comparison logic.</li>
              <li>Built to <code>dist/core.js</code> with declarations and maps.</li>
            </ul>
          </article>
          <article className="panel">
            <h3><code>@ottimo/engine</code> (root)</h3>
            <ul className="check-list">
              <li>Rendered collection and orchestration: Playwright/Chromium, axe-core, SSRF-checked discovery/navigation, rules, site analysis.</li>
              <li>Used by the API to run real audits.</li>
              <li>Built to <code>dist/index.js</code> plus chunks.</li>
              <li>Must not be imported by browser code.</li>
            </ul>
          </article>
        </div>
        <div className="section-actions">
          <Link className="btn btn-secondary" to="/methodology">
            Read the methodology
          </Link>
        </div>
      </section>

      <section className="section section-dark">
        <div className="section-heading">
          <p className="eyebrow">5. Clean build and Netlify parity</p>
          <h2>Prove the build without sibling checkouts.</h2>
        </div>
        <p>
          Aloe and the app both use pinned shared revisions. For a clean build, clone only the one repo, install,
          then force the prep script with <code>NETLIFY=true</code> and a writable <code>OTTIMO_SPLIT_DIR</code>.
          The prep clones and builds the pinned shared packages and repoints <code>node_modules/@ottimo/*</code>.
          The <code>/tmp</code> path below is a Unix example — Windows developers should use a writable folder of
          their choice and set the variables in their shell first.
        </p>
        <h3>Clean aloe build</h3>
        <Code children={`git clone https://github.com/ottimosite/aloe.git\ncd aloe\nnpm ci\nNETLIFY=true OTTIMO_SPLIT_DIR=/tmp/ottimo-split npm run build`} />
        <h3>Clean app build</h3>
        <Code children={`git clone https://github.com/ottimosite/ottimo.git\ncd ottimo\nnpm ci\nNETLIFY=true OTTIMO_SPLIT_DIR=/tmp/ottimo-split npm run build`} />
        <p className="muted">
          The shared repos are public, so no token is needed. A successful build must produce <code>dist/</code> and, for the app, the assembled functions. Do not use branch heads when a pin is required.
        </p>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Troubleshooting</p>
          <h2>When the local setup breaks.</h2>
        </div>
        <div className="grid two">
          <article className="panel">
            <h3>Node / engine</h3>
            <ul className="check-list">
              <li>EBADENGINE with Node 26: use Node 24 for CI/Netlify parity. Node 26 may still build locally.</li>
              <li>Stale UI after changing a shared package: rebuild its <code>dist</code> and restart dev if needed.</li>
              <li>A browser-only import in core: move the pure logic to <code>core.ts</code> and keep browser/Node dependencies in the root entry.</li>
            </ul>
          </article>
          <article className="panel">
            <h3>Docker / ports / database</h3>
            <ul className="check-list">
              <li>Port already in use: stop the old dev server or Supabase stack; do not run duplicates on <code>:5173</code>, <code>:9999</code>, <code>:54321</code>–<code>:54324</code>.</li>
              <li>Bind failure on <code>:54322</code>: another Supabase project owns the port. Use the correct workdir or stop the other stack.</li>
              <li>Docker Desktop paused: unpause it before <code>supabase start</code>.</li>
              <li>Database reset destroys local data; it is disposable. Never use <code>--linked</code> against production.</li>
            </ul>
          </article>
          <article className="panel">
            <h3>Auth / Mailpit / audits</h3>
            <ul className="check-list">
              <li>No email arrives: check Mailpit at <code>127.0.0.1:54324</code> — local mail never leaves the machine, so there is no spam folder to check — and confirm <code>setup:local</code> pointed the app at the local stack.</li>
              <li>Sign-in loop or stale session: sign out/in, restart dev, and confirm the app and functions use the same local Supabase URL/keys.</li>
              <li>Audit 503 <code>AUDIT_SERVICE_NOT_CONFIGURED</code>: the audit-worker secret is missing or differs between functions. Regenerate through <code>npm run setup:local</code> and restart.</li>
              <li>Audit fails immediately: check the target is public and allowed, the worker secret is set, and the function logs.</li>
            </ul>
          </article>
          <article className="panel">
            <h3>Build / revision</h3>
            <ul className="check-list">
              <li>API revision mismatch: the API checkout is not at <code>api-rev.txt</code>. Check out the pin or update the pin intentionally with an API change.</li>
              <li>Missing <code>@ottimo/*</code>: sibling checkouts are absent or stale; run install/build for the package you changed.</li>
              <li>Clean build fails: confirm <code>OTTIMO_SPLIT_DIR</code> is writable and the pinned repos are reachable. Public repos need no token.</li>
              <li>Old function behavior after a change: restart the Functions/dev server; the bundle is assembled at startup.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="section cta-band">
        <div>
          <p className="eyebrow">Next</p>
          <h2>Start with one site and one baseline.</h2>
        </div>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/pricing">
            See pricing
          </Link>
          <Link className="btn btn-secondary" to="/what">
            What Ottimo does
          </Link>
        </div>
      </section>
    </PageShell>
  )
}