# Rescue Report

**Smith:** @securitysmith
**Date:** 2026-07-07
**Duration:** 5 hrs
**Package:** Security Audit
**Job ID:** smith-job-5287

---

## What was broken

6 security issues found (2 critical, 2 high, 2 medium):

- **[CRITICAL]** `.env.example:L3` — `NEXT_PUBLIC_STRIPE_SECRET_KEY` had the `NEXT_PUBLIC_` prefix, exposing the Stripe secret key in the client bundle. Any user could extract it from browser DevTools.
- **[CRITICAL]** `lib/supabase-admin.ts:L1` — `'use client'` directive on a file using the Supabase service role key. The service role key bypasses all RLS policies and was being sent to the browser.
- **[HIGH]** `app/api/documents/route.ts:L14` — IDOR vulnerability. The API fetched documents by `id` query param with no ownership check. Any authenticated user could read any other user's documents by guessing UUIDs.
- **[HIGH]** `app/api/contact/route.ts` — no rate limiting on the email sending endpoint. The server could be used as an unlimited email relay.
- **[MEDIUM]** `components/CommentList.tsx:L12` — `dangerouslySetInnerHTML` rendering user-submitted comment content without sanitization. XSS vulnerability.
- **[MEDIUM]** `supabase/migrations/20260101_init.sql` — RLS never enabled on the `documents` table, meaning all PostgREST access bypassed row-level security.

---

## What was fixed

- Renamed `NEXT_PUBLIC_STRIPE_SECRET_KEY` to `STRIPE_SECRET_KEY` in `.env.example` and all usages — see commit `u7v8w9x`
- Moved Supabase admin client to `lib/supabase-admin.server.ts` (no `'use client'`), updated all imports — see commit `u7v8w9x`
- Added `WHERE user_id = auth.uid()` filter to documents API route — see commit `y1z2a3b`
- Added Upstash rate limiting (10 req/min per IP) to contact route — see commit `c4d5e6f`
- Replaced `dangerouslySetInnerHTML` with `DOMPurify.sanitize()` in CommentList — see commit `g7h8i9j`
- Added `ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY` + SELECT/INSERT/UPDATE/DELETE policies — see Supabase migration `20260707_enable_rls_documents`

---

## Verify it works

- [ ] Open browser DevTools → Sources → search for your Stripe key → should not appear in any JS bundle
- [ ] Try accessing `GET /api/documents?id=<someone-elses-uuid>` — should return 404
- [ ] POST to `/api/contact` 11 times in 60 seconds → 11th request should return 429
- [ ] Post a comment with `<script>alert('xss')</script>` → should display as escaped text, no alert
- [ ] Supabase dashboard → Table Editor → documents → RLS should show as enabled

---

## Watch for

The Upstash rate limiter requires `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in your production environment. These are set in Vercel env vars — confirm they're present before deploying.

---

## Related

- Smith job: https://aismiths.cloud/jobs/smith-job-5287
- Rescue guide: https://aismiths.cloud/guides/ai-build-security-checklist

---

*Rescued by [Smith](https://aismiths.cloud) — the AI project rescue marketplace.*
