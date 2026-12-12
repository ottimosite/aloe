import { startUrl } from '../content/site'
import { PageShell } from '../components/SiteLayout'

function Code({ children }: { children: string }) {
  return (
    <pre className="code-block">
      <code>{children}</code>
    </pre>
  )
}

export function LocalSetupPage() {
  return (
    <PageShell>
      <section className="page-head">
        <p className="eyebrow">Local setup</p>
        <h1>Audit your live site from your own machine.</h1>
        <p className="lede">
          The hosted Ottimo runs under a 1 GB memory limit, and heavy pages can fail there. Run Ottimo locally
          instead and the audit uses your computer's full memory: same engine, same report, pointed at your live
          website. This page takes you from clone to a finished audit of a real site.
        </p>
      </section>

      <section className="section prose">
        <h2>Why run it locally?</h2>
        <p>
          Hosted audits run in a serverless function capped at 1024 MB of memory, and that cap cannot be raised on
          the current plan. Most sites audit fine under it. Heavy ones do not: the browser runs out of memory,
          retries die the same way, and the report says plainly that pages could not be measured.
        </p>
        <p>
          A local audit has no such ceiling. It runs stock Chromium on your machine, through the same server path
          and the same five lenses — performance, search visibility, accessibility, technical quality and AI
          readiness — so a site that cannot be measured hosted can still be audited, evidenced and verified.
          Experience is planned and is not measured yet, locally or hosted.
        </p>
        <p>
          That is the whole reason this page exists. Local Ottimo is a tool you point at a live website; it is not
          a different product, and running it locally does not change what the hosted service can measure.
        </p>

        <h2>What you need</h2>
        <ul>
          <li>
            <strong>Git</strong>, to clone the repositories. They are public; no token is needed.
          </li>
          <li>
            <strong>Node 24</strong> (<code>&gt;=24 &lt;25</code>) with npm. Node 26 currently runs locally but
            prints an <code>EBADENGINE</code> warning; use 24 for reproducible builds, as CI and the hosted build
            do.
          </li>
          <li>
            <strong>Docker</strong>, running. The local database, sign-in and mail catcher run as containers. On
            Windows, start Docker Desktop first.
          </li>
          <li>
            A few gigabytes of disk and some patience for the first start: the first local stack start downloads
            container images and can take 15–20 minutes. After that it starts in moments.
          </li>
        </ul>
        <p>
          You do not need a Supabase account, a Netlify account, or any production credential. Everything below
          runs on your machine, and sign-in mail never leaves it.
        </p>

        <h2>1. Clone the repositories</h2>
        <p>
          Ottimo is split into public repositories that expect a specific layout: the app, and a sibling folder
          holding the backend and shared packages. Clone them exactly like this and the relative paths resolve on
          their own.
        </p>
        <Code>{`mkdir ottimo-local
cd ottimo-local
git clone https://github.com/ottimosite/ottimo.git
mkdir ottimo-split
cd ottimo-split
git clone https://github.com/ottimosite/api.git
git clone https://github.com/ottimosite/contracts.git
git clone https://github.com/ottimosite/engine.git
git clone https://github.com/ottimosite/components.git
cd ..`}</Code>
        <p>You now have:</p>
        <Code>{`ottimo-local/
  ottimo/            the app you run
  ottimo-split/
    api/             backend functions, database, sign-in
    contracts/       shared types, plans and rules data
    engine/          the audit engine
    components/      shared interface components`}</Code>

        <h2>2. Install and build the shared packages</h2>
        <p>
          The app consumes the shared packages as local files, so build them once, in dependency order, then
          install the backend and the app.
        </p>
        <Code>{`cd ottimo-split/contracts
npm install
npm run build

cd ../engine
npm install
npm run build

cd ../components
npm install
npm run build

cd ../api
npm install

cd ../../ottimo
npm install
npx playwright install chromium`}</Code>
        <p>The last command installs the Chromium browser the audits run in. It is a one-time download.</p>

        <h2>3. Start the local stack and write local settings</h2>
        <p>Still in the <code>ottimo</code> folder:</p>
        <Code>{`npm run supabase -- start
npm run setup:local`}</Code>
        <p>
          The first command starts the full local stack — database, sign-in, API, mail catcher and admin studio —
          against the backend repository's configuration. Start the full stack: starting only the database (
          <code>db start</code>) leaves sign-in and mail out, and the next step cannot read what it needs.
        </p>
        <p>
          <code>setup:local</code> then writes a local <code>.env</code> file from that stack: local addresses,
          local keys, and a generated secret for the audit worker. It only ever writes localhost values and
          refuses anything else, so it cannot point your copy at the hosted service.
        </p>
        <p>
          Two rules, stated whole: <strong>never put production credentials in .env, and never commit .env.</strong>{' '}
          Local development uses the local stack's values only. The file is ignored by Git; keep it that way.
        </p>

        <h2>4. Run Ottimo</h2>
        <Code>{`npm run dev`}</Code>
        <p>
          Open <strong>http://127.0.0.1:5173</strong>. That is your local Ottimo: the app, with its backend
          functions running beside it on your machine.
        </p>
        <p>Useful local addresses while it runs:</p>
        <ul>
          <li>App: http://127.0.0.1:5173</li>
          <li>Sign-in mail (Mailpit): http://127.0.0.1:54324</li>
          <li>Database studio: http://127.0.0.1:54323</li>
          <li>Local API: http://127.0.0.1:54321</li>
          <li>
            Database itself: <code>127.0.0.1:54322</code> — Postgres, not a web page
          </li>
        </ul>
        <p>
          Leave the terminal running while you audit. Local audits run inside that process, so stopping it, or
          letting the laptop sleep, stops an audit in flight. Closing the browser tab is fine; the audit stays
          listed when you come back.
        </p>

        <h2>5. Create your local account</h2>
        <p>There are no passwords. In your local Ottimo:</p>
        <ol>
          <li>
            Open <strong>http://127.0.0.1:5173/start</strong> and enter your website and your email address.
          </li>
          <li>
            Open <strong>Mailpit at http://127.0.0.1:54324</strong>. The verification email is there — local mail
            is caught on your machine, so there is no inbox or spam folder to check.
          </li>
          <li>
            Follow the link in that email, then press <strong>Sign me in</strong> on the confirmation page. The
            link only works when you press that button, so previews and scanners cannot spend it first.
          </li>
          <li>You land on your dashboard, with a workspace in your local database.</li>
        </ol>
        <p>The email address only ever exists in your local database. Nothing is sent anywhere.</p>

        <h2>6. Audit your live site</h2>
        <p>
          This is the payoff. From the dashboard, add the live website you want to audit — your own, or a client's
          you are allowed to audit — and start the audit.
        </p>
        <p>
          Ottimo opens the site in a real browser on your machine, measures up to 10 pages one at a time, and
          builds the same report the hosted service builds: a health score, a prioritised fix list with the
          evidence behind each finding, and measured, inferred and unavailable kept distinct. It is lab data from
          your machine, not real-user field data, and the report says so.
        </p>
        <p>
          Because the audit runs with your computer's full memory, heavy pages that fail under the hosted 1 GB
          ceiling complete here. Fix something on the live site, re-audit, and the report shows what actually
          changed — a finding is only marked verified when the re-audit proves it.
        </p>

        <h2>Stopping and starting again</h2>
        <p>Stop the app with Ctrl+C in its terminal. Stop the local stack with:</p>
        <Code>{`npm run supabase -- stop`}</Code>
        <p>
          Next time, from the <code>ottimo</code> folder: <code>npm run supabase -- start</code>, then{' '}
          <code>npm run dev</code>. Your local workspace and audits are still there. The local database is
          disposable by design — if you ever want a clean slate, <code>npm run supabase -- db reset</code>{' '}
          rebuilds it from scratch and destroys local data, so use it deliberately.
        </p>

        <h2>Troubleshooting</h2>
        <ul>
          <li>
            <strong>Node version warning (EBADENGINE).</strong> You are not on Node 24. Switch to Node 24 and
            reinstall; newer Node may run, but 24 is what CI and the hosted build use.
          </li>
          <li>
            <strong>The stack will not start.</strong> Docker is not running, or is paused. Start Docker Desktop,
            wait for it to be ready, then run <code>npm run supabase -- start</code> again.
          </li>
          <li>
            <strong>"Authentication is not configured", or sign-in errors.</strong> The local stack is not
            running, or <code>setup:local</code> has not written <code>.env</code> yet. Start the stack, run{' '}
            <code>npm run setup:local</code>, restart <code>npm run dev</code>.
          </li>
          <li>
            <strong>No verification email.</strong> Check Mailpit at http://127.0.0.1:54324 — local mail never
            leaves the machine, so there is no spam folder to check. If Mailpit is empty, the app is probably not
            pointed at the local stack; rerun <code>npm run setup:local</code> and restart.
          </li>
          <li>
            <strong>A port is already in use.</strong> An earlier <code>npm run dev</code> is still running. Stop
            it first; do not run two copies at once.
          </li>
          <li>
            <strong>A heavy site still struggles.</strong> Local removes the hosted memory ceiling, not physics:
            a very heavy page still needs the memory and time it needs, one page at a time. If pages cannot be
            measured, the report says which ones and why, rather than guessing.
          </li>
        </ul>

        <h2>Prefer not to run it yourself?</h2>
        <p>
          You do not have to. The hosted Ottimo audits most sites without any of this, and the verification
          service is done for you: we baseline your client's site, prioritise the fixes, and verify the result
          after your work.
        </p>
        <p>
          <a className="btn btn-primary" href={startUrl}>
            Start with your website
          </a>
        </p>
        <p>
          Run it locally when a site is too heavy for the hosted ceiling, or when you want the engine on your own
          machine. Either way, it is the same evidence.
        </p>
      </section>
    </PageShell>
  )
}
