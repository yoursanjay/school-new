---
status: resolved
trigger: "GET / returns 404 after a long initial Next.js compile, then repeated requests return 404 quickly"
created: "2026-12-03"
updated: "2026-12-03"
---

## Symptoms
- Expected: The homepage at `/` should render.
- Actual: `GET /` returns 404; the first request reports a 32.3s compile, later requests are faster.
- Error: No stack trace provided; only Next.js request logs.
- Timeline: Unknown.
- Reproduction: Request `/` from the running dev server.

## Current Focus
- hypothesis: The source routes are valid, but the active Next.js dev output/cache is inconsistent.
- evidence:
  - `app/page.tsx` exists and the installed Next.js docs map it to `/`.
  - The dev manifest lists `/page` and `/transport/page`, but `/`, `/transport`, and an unknown path all return the same default 404 page.
  - No `middleware`/`proxy` or `notFound()` call was found.
  - Production compilation succeeds, but type-checking fails on malformed generated files under `.next/dev/types`.

## Resolution
- root_cause: The generated `.next/dev` output was inconsistent with the source routes; malformed generated route types also caused type-check errors.
- fix: Restarted Next.js with a fresh `.next/dev` cache. No source code changes were needed.
- verification: `/` and `/transport` both return HTTP 200; `tsc --noEmit --incremental false` passes.
- files_changed: No application source files.
