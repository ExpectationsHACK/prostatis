# Stynark by Stynark

Global platform that teaches website building with AI, plus web solutions, SEO, automation, lead generation and AI agents. Two one-time tracks — **Fast Track** (14 lessons, $27, or ₦23,500 in Nigeria) and **Main Track** (26 lessons, $44, or ₦46,500 in Nigeria), self-paced with lifetime access — 3 free lessons after sign-up (once the student joins the WhatsApp community), a WhatsApp community, and 50 free public tools.

**Status:** marketing site; all 50 free tools (+6 bonus) live and tested; Supabase auth; Paystack one-time payments (test/demo); the full written course (27 lessons with illustrations, tasks, resources and quizzes) plus 3 free lessons, with every track lesson visible but locked until payment; progress, XP, levels and streaks; final assessments and certificates.

## How the system fits together

| Part | What it does | Where |
|---|---|---|
| Website and app | Next.js 16 (App Router) on **Netlify**: marketing pages, 56 free tools, sign-in, checkout, the course, dashboard, admin | `src/app`, `netlify.toml` |
| Accounts and data | **Supabase**: sign-in (email, magic link, Google), Postgres with row-level security; progress, payments and access are written only by the server | `src/lib/supabase`, `supabase/migrations` |
| Payments | **Paystack** one-time charges: naira for visitors in Nigeria, US dollars for everyone else (`src/lib/pricing.ts`). Every payment is re-checked with Paystack server-to-server (callback, webhook, `/checkout/status`) before access opens; access is lifetime | `src/lib/paystack.ts`, `src/lib/settle-payment.ts`, `src/lib/membership.ts` |
| Email | **Resend**: account emails, certificates, newsletter (needs a verified sending domain) | `src/lib/email*.ts` |
| Analytics | Built-in cookieless visitor counts, plus optional **PostHog** (EU) | `src/lib/analytics*.ts`, `src/lib/observability` |
| Errors | Optional **Sentry** (EU): browser and server errors | `src/instrumentation*.ts` |
| AI writing in tools | Optional **Anthropic** API; off without a key | `src/app/api/tools/ai` |
| Offline | A service worker serves an offline page that reloads itself | `public/sw.js`, `public/offline.html` |
| Marketing | Five video ads and their render pipeline | `marketing/ads` |

The flow that matters most: **sign up → pay with Paystack → the server verifies the payment → lifetime access to the track → lessons (quiz + task each) → final assessment → verified certificate**. `/admin/system` checks every service live and shows what's missing.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional in dev
npm run dev
```

Everything runs on Supabase, in development too: there is no preview or demo mode. Sign in with a
real account; to test the course without paying, add your account's email to
`PERMANENT_STUDENT_EMAILS` (it must be confirmed) and it gets the Main Track with no end date.

## Supabase setup

1. Create a project. Run every file in `supabase/migrations/` in order (SQL editor, or `supabase db push`).
2. Copy the URL, publishable key and secret key into `.env.local` (see `.env.example`).
3. Authentication → URL Configuration: set **Site URL** to your site, and add
   `http://localhost:3000/auth/callback` (plus your production `/auth/callback`) to **Redirect URLs**.
4. Optional for local testing: turn off "Confirm email" under Authentication → Providers → Email,
   so signup logs you straight in.

## Payments

Two modes, picked automatically (`src/lib/paystack.ts`):

| Mode | When | What happens |
|---|---|---|
| paystack | `PAYSTACK_SECRET_KEY` set | Real Paystack checkout. `sk_live_…` takes real money; with an `sk_test_…` key it's Paystack test mode (test card 4084 0840 8408 4081, CVV 408). |
| disabled | No key | Checkout says payments aren't open. |

/admin/system checks the key live (read-only) and shows the webhook URL to paste into Paystack.

Flow: `/pricing` → `/checkout/[plan]` (sign-up/login first if needed) → Paystack → `/api/paystack/callback`
(re-verifies the transaction server-side, checks amount/currency) → `/welcome` (WhatsApp invite, auto-opens) → `/dashboard`.

- **Webhook:** in Paystack → Settings → API Keys & Webhooks, set the URL to `https://<your-domain>/api/webhooks/paystack`.
  It checks the `x-paystack-signature` HMAC, re-verifies charges, and handles renewals, cancellations and failed payments.
  To receive webhooks locally, expose port 3000 with a tunnel (e.g. `ngrok http 3000`).
- **One-time, lifetime:** each payment opens its track for good (`current_period_end` = 9999-12-31). Checkout never sells a track the member already has; buying the Main Track upgrades a Fast Track member. Admins can close access (e.g. after a refund) and restore it from the student's page.
- Payment recording is idempotent per reference, so the callback and webhook can both fire safely.
- Membership access = `current_period_end` + 3 days grace (`src/lib/membership.ts`).

## The course

- **Tracks** (`src/lib/curriculum.ts`): each day points to a written lesson by id. The tracks share lessons where they overlap, and progress on a shared lesson counts in both.
- **Lessons** (`src/content/lessons/<id>.ts`, one file each, typed by `src/content/types.ts`): intro, sections of blocks (text, steps, copy-able prompts, code, tips, warnings, tables, links to our tools, figures), a practical task with a done-checklist, outside resources, and a 5-question quiz. Figures are coded illustrations — tool output, product thumbnails, or teaching diagrams (`src/components/art/lesson-diagram.tsx`).
- **Assessment:** a lesson is complete when its quiz is passed (70%+) **and** its task is confirmed. Every lesson in a track is open from the start (members can skip around); the final assessment needs every lesson complete. Quizzes are graded by server actions (`src/app/learn/actions.ts`); the answer key never reaches the browser, and explanations are shown only after a pass. Option order is shuffled per question, stably, so answer positions carry no pattern. The final assessment draws one question per lesson (pass mark 75%) and issues a printable certificate with an ID.
- **XP, levels, streaks** (`src/lib/learning/engine.ts`): 10 XP per correct answer on the first pass, +25 for a perfect quiz, +50 for the task, +100 for completing the lesson, +300 for the final. Every award is idempotent per (kind, ref) and written only by the server. Streaks count consecutive Africa/Lagos days with a quiz submission or task completion.
- **Storage** (`src/lib/learning/store.ts`): Supabase tables `lesson_progress`, `xp_events`, `activity_days`, `final_exams` (migration `20260929120000_learning.sql`; members can read their own rows, only the secret key writes).

### Lesson format

Every lesson has: a “You'll need” list, plain-English Jargon busters for each new word, real-life scenarios, “Try it now” practice, ungraded quick checks, common-mistakes tables, a real-world mission, key takeaways, and a 5-question assessment where each question points at the takeaway that teaches it. A “Start here” orientation (`/learn/start`) covers costs, paying for AI tools from Nigeria, study habits and getting unstuck; `/learn/glossary` collects every Jargon buster. Gamification: XP, levels, streaks, badges (`badges()` in the engine) and a celebration when a lesson completes or a level/badge is earned.

### Adding or editing a lesson

Edit or add a file in `src/content/lessons/`, register new ones in `index.ts`, and point a module's `lesson` at it. `npm test` checks every day has a lesson, every lesson has a figure, a task, 3+ https resources, a valid 5-question quiz, and that every tool it links to exists.

## Where things live

| Path | What |
|---|---|
| `src/lib/site.ts` | Name, tagline, the two plans (price, lesson count, results); access is lifetime |
| `src/lib/curriculum.ts` | 7 pillars; Fast Track (14 lessons) and Main Track (26 lessons), self-paced |
| `src/lib/tools.ts` | Registry: 50 core + 6 bonus tools — pillar, copy, illustration |
| `src/lib/tool-defs/*.ts` | Tool logic per pillar (pure functions, unit-tested) |
| `src/components/tools/kit/` | Renders any tool definition (form + output blocks) |
| `src/components/art/` | Coded illustrations on a fixed 320×200 artboard: tool thumbnails, product thumbnails, website kinds, lesson diagrams |
| `src/lib/showcase.ts` | 37 example products, placeholder wins and team |
| `src/lib/models.ts` | Claude API prices + default ₦/$ rate used by calculators |
| `src/components/tools/` | One client component per live tool, registered in `tool-renderer.tsx` |
| `src/app/api/waitlist/route.ts` | Waitlist endpoint |
| `src/proxy.ts` | Refreshes the Supabase session on each request; redirects signed-out users away from member pages |
| `src/lib/membership.ts` | Plans, access check, idempotent payment → subscription recording |
| `src/app/(auth)/` | Signup, login (password + magic link), server actions |
| `src/app/checkout/`, `src/app/api/paystack/`, `src/app/api/webhooks/paystack/` | Payment flow |
| `src/app/dashboard/` | Member home (progress, next lesson), billing |
| `src/app/learn/` | The course: track overview, lessons, final assessment, certificate |
| `src/app/api/tools/analyze/` | Live website checks for the tools (SSRF-guarded fetch, optional PageSpeed via `PAGESPEED_API_KEY`) |
| `src/app/api/tools/ai/`, `src/lib/server/ai.ts` | Optional “Write it with AI” for 20 text tools (Claude, structured output, per-visitor and daily limits, honesty check). Off unless `ANTHROPIC_API_KEY` is set |
| `src/app/api/tools/fx/` | Today's USD→NGN rate for the money tools (cached 6 hours) |

### Tool experience

Every tool page wraps the tool in an app flow: the problem → how to use it (3 steps) → the tool → “Now put it to work”. The engine autosaves inputs on the device, restores them from a shareable link (`?in=` encodes the inputs), offers one-tap industry examples, and has a result bar (copy everything, download, print/PDF, share link). Checklists remember ticks. Hand-built tools get the same features through `useToolState` + `AppToolLayout` (`src/components/tools/kit/app-tool.tsx`).

### Adding a tool

1. Add a definition to the right pillar file in `src/lib/tool-defs/` (fields + a pure `generate` function, or a checklist).
2. Add its entry to `src/lib/tools.ts` with a pillar, description, use case and illustration scene, and a guide in `src/lib/tool-guides.ts`. Give generators 2+ `examples`.
3. Run `npm test` — the suite checks every tool with example, empty and messy inputs, speed, and that no tool is missing an implementation.

## Tests

```bash
npm test
```

## Deploying to Netlify (recommended, free)

Netlify's free plan allows commercial sites and runs every part of the app (server pages, server
actions, the proxy). `netlify.toml` holds the build settings; Netlify detects Next.js and uses its
OpenNext adapter by itself.

1. Netlify → Add new project → Import an existing project → GitHub → this repository.
2. The build command (`npm run build`) and publish directory (`.next`) come from `netlify.toml`.
3. Project configuration → Environment variables: add everything from `.env.example`. Mark the secret
   keys (`SUPABASE_SECRET_KEY`, `PAYSTACK_SECRET_KEY`, `RESEND_API_KEY`, `ANTHROPIC_API_KEY`,
   `SENTRY_AUTH_TOKEN`) as secret. `NEXT_PUBLIC_*` values are baked in at build time: redeploy after
   changing one.
4. Deploy, then set `NEXT_PUBLIC_SITE_URL` to the live address and redeploy.

The free plan has 300 credits a month (a production deploy is 15, a GB of traffic 20). When they run
out, **every project on the account pauses until next month**, so deploy in batches rather than on
every small push, and watch Usage in the Netlify dashboard. The Personal plan ($9/month) has 1,000.

After the first deploy: add `<address>/auth/callback` to Supabase → Authentication → URL Configuration,
set Paystack's webhook to `<address>/api/webhooks/paystack`, then open `/admin/system` on the live site
to check every service.

## Deploying to Cloudflare (Workers Paid only)

The project also runs on Cloudflare Workers through the OpenNext adapter (`wrangler.jsonc`,
`open-next.config.ts`), but **not on the free Workers plan**: it allows about 10 ms of CPU per request,
and signed-in pages (sign-in, dashboard, lessons) need more, so they fail with "Error 1102: Worker
exceeded resource limits". Workers Paid ($5/month) allows 30 seconds.

Let Cloudflare build from GitHub (Workers & Pages → Create → Import a repository) with build command
`npx opennextjs-cloudflare build` and deploy command `npx wrangler deploy`. Set `NEXT_PUBLIC_*` values
as **build** variables and the secret keys as runtime **secrets**. From your own machine instead
(Linux, macOS or WSL; OpenNext isn't reliable on plain Windows): `npx wrangler login`, then
`npm run deploy`. The same after-deploy steps as Netlify apply.

## Analytics and error tracking

Both are optional and off until their keys are set (then redeploy: the keys are read at build time).

- **PostHog** (`NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN`, `NEXT_PUBLIC_POSTHOG_HOST`): page views and clicks
  from the browser, loaded after the page is idle as its own file, with no cookies (localStorage),
  no session recordings, Do Not Track respected, and nothing from `/admin` or receipts. Signed-in
  members are identified by account id only (`src/components/member-identity.tsx`). The server adds
  `payment_succeeded`, `lesson_completed` and `final_passed` (`src/lib/server/product-events.ts`),
  which ad blockers can't hide.
- **Sentry** (`NEXT_PUBLIC_SENTRY_DSN`): errors from the browser (`src/instrumentation-client.ts`,
  `src/app/global-error.tsx`) and the server (`src/instrumentation.ts`: Server Components, server
  actions, route handlers, the proxy). Errors only, no tracing or replays, no names, emails or IPs.
  Set `SENTRY_AUTH_TOKEN`, `SENTRY_ORG` and `SENTRY_PROJECT` too and the build uploads source maps for
  readable stack traces; without them `next.config.ts` leaves the build untouched.

`/admin/system` shows whether each is switched on.
