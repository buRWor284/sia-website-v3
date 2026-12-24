<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project: syedirfanajmal.com + EMOS Platform

**Repo:** github.com/buRWor284/sia-website-v3
**Live site:** www.syedirfanajmal.com (Next.js App Router, React, Tailwind v4, Vercel)
**Full spec:** `EMOS-Platform-RFP.md` (workspace root — read this first)

---

## Two parallel tracks

### Track 1 — Public marketing site
Largely complete. Remaining: ~39 podcast episodes to publish, Resources section content pages.

### Track 2 — EMOS Platform
Multi-tenant SaaS at `/emos-platform/*`. Authenticated via Clerk. Data in Supabase.

---

## EMOS workflow (5-stage, updated June 2026)

```
SignalIQ → AssetIQ → JournoCollabIQ → PressIQ → CoverageIQ
```

1. **SignalIQ** — detect newsworthy story gaps from open data
2. **AssetIQ** — build a linkable asset (report, calculator, quiz, mini-SaaS) around the signal
3. **JournoCollabIQ** — research journalists who'd care about this asset
4. **PressIQ** — score and craft the pitch, informed by asset + journalist context
5. **CoverageIQ** — track pitches from drafted → amplified, log placements

**Two-track model:** Public tools at `/tools/*` are free lead magnets (rate-limited, no persistence). Platform tools at `/emos-platform/dashboard/*` are authenticated clones with full persistence, cross-tool data flow, and no rate limits.

**Soft progression:** All tools always accessible. Stage bar on dashboard shows progress and recommended next steps. No hard gating.

---

## What's built (as of June 2026)

### Auth + DB (Phase 1 ✅)
- Clerk auth protecting `/emos-platform/*`
- Supabase with full schema, RLS, `get_current_org_id()` with Clerk sub fallback
- SIA org + Irfan's user seeded
- `SUPABASE_SERVICE_ROLE_KEY` env var required in Vercel for server-side writes

### Platform tools (Phases 2–8 ✅)
Pipeline order: SignalIQ → AssetIQ → JournoCollabIQ → PressIQ → CoverageIQ

- `/emos-platform/dashboard` — unified pipeline view: one card per tool in order, live data counts, "you are here" banner
- `/emos-platform/dashboard/signaliq` — full scan, startup context re-ranking, "Save to EMOS →", "Build asset →" → AssetIQ
- `/emos-platform/dashboard/assetiq` — linkable asset tracker: create from signal, type/status/keyword, "Find journalists →" → JournoCollabIQ; AI-assisted brief drafting via `asset-brief` API
- `/emos-platform/dashboard/journocollabiq` — journalist CRM: table with DR/pitches/placements, add/edit/delete, "Score a pitch →" → PressIQ (passes assetTitle/assetType/assetIdea)
- `/emos-platform/dashboard/pressiq` — full scorer, reads ?beat= + ?assetTitle/Type/Idea from URL, asset context banner, "Track this pitch →" → CoverageIQ (passes ?pitch= query)
- `/emos-platform/dashboard/coverageiq` — full pipeline (pitches, contacts, coverage log, PESO, alerts); PipelineNav at bottom; auto-opens New Pitch modal with prefilled subject when arriving from PressIQ
- All tools have PipelineNav footer showing position + "Next step" CTA with full context handoff

### Cross-tool context handoffs (Phase 7 ✅)
- SignalIQ → AssetIQ: signal data passed via URL
- AssetIQ → JournoCollabIQ: asset context passed
- JournoCollabIQ → PressIQ: ?assetTitle/Type/Idea in URL; PressIQ shows amber asset context banner
- PressIQ → CoverageIQ: ?pitch= (top scored pitch query, truncated to 200 chars); CoverageIQ auto-opens New Pitch modal prefilled

### SignalIQ coverage refresh (cron)
- **Vercel Cron:** `/api/signaliq/refresh-coverage` fires daily at 02:00 UTC (`vercel.json`)
- **GitHub Actions:** `.github/workflows/signaliq-coverage-refresh.yml` fires every 30 minutes as a supplement; hits the same endpoint with `CRON_SECRET`
- Rotates through 120 preset seeds (6 beats × 20), batch size 2, GDELT rate-limited at 5.2s between calls
- Cursor persists in Supabase; full cycle completes in ~12 hours (Vercel) or ~6 hours (GHA)
- **Testing:** trigger manually from GitHub Actions → workflow_dispatch, or hit the endpoint directly with `Authorization: Bearer <CRON_SECRET>`

### Server actions
- `src/app/emos-platform/actions/coverageiq.ts` — createPitch, updatePitchStage, createJournalist, updateJournalist, deleteJournalist, getAlerts, updateAlertStatus
- `src/app/emos-platform/actions/signaliq.ts` — saveSignalFromOpportunity, saveSignalFromScan, getSignals, updateSignalStatus
- `src/app/emos-platform/actions/stage.ts` — recordStageEvent, getOrgStage (async functions only — no object exports)
- `src/lib/emos-stage-config.ts` — STAGE_META, STAGE_ORDER, EmosStage type (plain file, safe to import anywhere)

### Authenticated API routes (platform-only, no rate limit)
- `src/app/api/emos-platform/signaliq/scan/route.ts` — Clerk auth, no Turnstile, same scanBeat() as public
- `src/app/api/emos-platform/pitch-score/route.ts` — Clerk auth, no rate limit, always stores, same scoring logic as public
- `src/app/api/emos-platform/asset-brief/route.ts` — Clerk auth, generates AI asset brief from signal context

### Key files
- `src/lib/supabase.ts` — createSupabaseServerClient (Clerk JWT), createSupabaseServiceClient (service role)
- `src/lib/pitch/log.ts` — saves PressIQ scores to Supabase on every analysis
- `src/components/emos-platform/` — platform client components (SignalIQPlatformClient, PressIQPlatformClient, JournoCollabIQClient)
- `supabase/fix-rls-function.sql` — run this in Supabase if RLS isn't resolving
- `supabase/seed-coverageiq.sql` — seed data for SIA org

---

## What's next (Phase 9+)

### Phase 9 — Billing (Stripe, D-9)
- Not started. Requires a conversation before work begins.

### AssetIQ AI-assisted creation (sub-task of Phase 6, partially done)
- `asset-brief` API route exists; UI flow for drafting survey questions / report outlines / calculator specs from a signal is pending

---

## Git workflow
- Single maintainer. Commit directly to main.
- Sandbox environment cannot push (proxy restriction) — always provide exact git commands for user to run locally.
- Stale `.git/index.lock` / `.git/HEAD.lock` files appear frequently — user deletes manually with `rm`.

## FactcheckIQ (as of 29 Jul 2026)

Authenticated EMOS tool. Engine lives in `src/lib/factcheck/`, routes under `src/app/api/emos-platform/factcheck/`, client is `src/components/emos-platform/FactcheckIQClient.tsx`. Supabase tables `fact_check_runs` / `fact_check_claims`.

**Two engines, selected by the `FACTCHECK_ENGINE` env var.**
- Unset or `vercel` (CURRENT, and the deliberate fail-safe default): full audits run on Vercel in 300-second windows, checkpointing to Supabase and resuming via the status-route poll and an every-minute cron. Bounded by `MAX_CONTINUATIONS` (6) and `RUN_ABSOLUTE_MAX_MS` (45 min).
- `worker`: full audits queue for an always-on Railway worker (`worker/index.ts`) that processes each run start to finish with no time limit. **The code is deployed and live but DORMANT.** Nothing runs it until the flag is set on both Vercel and Railway. Turning it on costs about $5/month of hosting and is deferred until FactcheckIQ has paying users.

**`MAX_CLAIMS_PER_RUN` is 20, and that number is load-bearing.** It is sized to what the Vercel engine can finish, not what it can start: measured wall clock is roughly 30 to 60 seconds per claim, so 20 claims is about 17 minutes against a 45-minute backstop. Do not raise it without either moving to the worker engine or re-measuring. Claims beyond the cap are reported as unchecked, never silently dropped.

**Hard guardrails. Do not touch these while reliability work is in flight:**
- `grade.ts` (especially `clampVerdict`), `prompts.ts`, and `verify.ts` are off limits. They encode verdict calibration and the fabrication guards, which are the product. Reliability and infra changes must not alter what a verdict means.
- Verify calls cost real money (Anthropic, roughly $0.12 per claim on the current Opus grader). Never double-drive a run: both engines claim work through the same `lease_until` compare-and-swap, and that invariant must hold.

**Known open items:** the finalize write in `run.ts` drops `progress.attempts`, so completed runs cannot be traced back to how many windows they took (correctness is fine, forensics are not). Five of nine claims in the 29 Jul canary rendered "No evidence summary returned by the grader." in the report table, including the fabricated one. Both are logged and deliberately deferred, since fixing the second means touching guardrailed files.

## Critical rules
- Never replace a whole existing file from a copy, backup, export or earlier chat. Read the current file in this repo and edit only what changes. On 28 Nov 2026 (3766499) old copies of six core pages overwrote the current ones and broke booking for 26 days.
- Before handing back a git block, check that every file in it belongs to the task, and stage by explicit path. A large unexpected diff in a file means stop and compare with GitHub main.
- `npm run build` first runs `scripts/check-site-essentials.mjs`. If it fails, fix the page. Change the script only when something was removed on purpose.
- `git commit` runs `scripts/check-no-old-versions.mjs` (through `.githooks/commit-msg`). It stops a commit that sets a file back to an exact older version of itself, two or more versions back. If it stops a commit, do not work around it: compare the files with GitHub main and tell Irfan. Put `[restore-ok]` in a commit message, or `--no-verify` in a git block, only when Irfan asked in this chat to restore an old version, and say so in the reply.
- Never use `git stash` in any form (`stash`, `pop`, `apply`), and never put it in a git block. On 28 Nov 2026 a stash command pulled a forgotten June stash onto six current pages.
- An unexpected merge conflict means stop. Never settle one with `git checkout --theirs` or `--ours`, and never commit to get past it. Tell Irfan which files conflict and wait.
- A build that fails right after a small or unrelated commit means stop. Compare the failing file with GitHub main before changing it. On 29 Nov 2026 a patch for such an error (`cfeb65d`) is what put the old pages live.
- Never rerun a git block from an earlier chat, and never re-apply an earlier chat's version of a file. When closing out or triaging an old chat, its code is history: read the current file in this repo first.
- `"use server"` files may ONLY export async functions. No object exports, no type re-exports. Types live in `src/lib/emos-stage-config.ts`.
- Always fetch `org_id` from the `organizations` table before any INSERT — never rely on RLS to inject it.
- Use `createSupabaseServiceClient()` in API routes and background jobs. Use `createSupabaseServerClient(token)` in Server Actions with Clerk JWT.
- Do NOT make unsolicited UI/UX changes to public tools at `/tools/*`. They are lead magnets and should stay as-is.

## Test data vs real data (2026-09-10)
- Test data is marked at the ORGANISATION: `organizations.is_test`. No other table has (or should get) an `is_test` column; every org-scoped table inherits it through `org_id`.
- Real-only reads: `join organizations o on o.id = t.org_id where o.is_test = false`. `pressiq_scores` and `ai_usage` also hold NULL-org rows (anonymous public-tool runs), which that inner join drops. Full how-to: `supabase/organizations-is-test.sql`.
- Test accounts are flagged AUTOMATICALLY: emails listed in `internal_test_accounts` (service-only table; `irfan@dmr.agency` is the designated test account) get their org set `is_test = true` by the `users_flag_test_org` trigger when provisioned. No test-mode button in the product, by Irfan's decision: it would confuse real customers.
- Only an operator (SQL editor / service role) can flip the flag; a trigger refuses it from `anon`/`authenticated`. The dashboard shows a red TEST ORG chip in the "Working for" bar (`TestOrgBadge.tsx`) when the signed-in org is flagged.
