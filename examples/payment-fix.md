# Rescue Report

**Smith:** @paymentpro
**Date:** 2026-07-07
**Duration:** 2 hrs
**Package:** Payment Fix
**Job ID:** smith-job-5103

---

## What was broken

- `app/api/webhooks/stripe/route.ts:L12` — `await request.json()` was called before `stripe.webhooks.constructEvent()`. Stripe's HMAC verification requires the raw request body as a string; parsing it as JSON first caused all webhook signature checks to fail. Stripe showed webhooks as "delivered" but they were all rejected by the handler.
- `app/api/webhooks/stripe/route.ts:L22` — the `catch` block returned `{ received: true }` with status 200 even when signature verification failed. This told Stripe the event was processed successfully, preventing retries and silently dropping all webhook events.
- `app/api/webhooks/stripe/route.ts:L31` — no idempotency check before `fulfillOrder()`. Stripe retries webhooks on network timeouts, causing the same `checkout.session.completed` event to fulfill orders multiple times.

---

## What was fixed

- Replaced `request.json()` with `request.text()` to preserve raw body for signature verification — see commit `m1n2o3p`
- Changed the `catch` block to return status 400 on signature failure, so Stripe retries correctly — see commit `m1n2o3p`
- Added idempotency check: query `orders` table for existing `stripe_session_id` before calling `fulfillOrder()` — see commit `q4r5s6t`

---

## Verify it works

- [ ] Install Stripe CLI: `brew install stripe/stripe-cli/stripe`
- [ ] Run: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`
- [ ] In a second terminal: `stripe trigger checkout.session.completed`
- [ ] Confirm your database shows the order as fulfilled (check Supabase table editor)
- [ ] Trigger the same event again — confirm the order is NOT fulfilled twice
- [ ] In Stripe dashboard → Developers → Webhooks → confirm events show status "Succeeded"

---

## Watch for

If you add new Stripe event types in future, handle them before the final `return NextResponse.json({ received: true })`. Unhandled event types should still return 200 (Stripe expects acknowledgment for all events), but log them so you know what you're ignoring.

---

## Related

- Smith job: https://aismiths.cloud/jobs/smith-job-5103
- Rescue guide: https://aismiths.cloud/guides/stripe-webhooks-not-firing

---

*Rescued by [Smith](https://aismiths.cloud) — the AI project rescue marketplace.*
