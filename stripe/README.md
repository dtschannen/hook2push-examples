# Stripe: push on payments

## A. Point Stripe's webhook at hook2push (no code)

hook2push has a **Stripe** template and checks Stripe's own `Stripe-Signature` header, so Stripe can call the endpoint directly.

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com) and pick the **Stripe** template. Copy its URL.
2. In the Stripe Dashboard, open **Developers → Webhooks**, add an endpoint with that URL, and select the events you want,
   for example `checkout.session.completed` and `invoice.payment_failed`.
3. Secure it: copy the signing secret Stripe shows (`whsec_...`) and, in the endpoint's **Security** settings, choose
   **Use a Platform's Secret** and paste it. Requests without a valid Stripe signature are now refused.

### The notification

> **checkout.session.completed**
> (the object's `description`, if it has one)

The template sends `{{type}}` as the title and `{{data.object.description}}` as the body. Many Stripe objects have no
description, so edit the body text in the endpoint, for example:

```
{{data.object.customer_details.email}} · {{data.object.amount_total}} {{data.object.currency}}
```

> **checkout.session.completed**
> ana@example.com · 8900 chf

Amounts arrive in the smallest unit (cents): templates insert values, they cannot calculate.
To make every push from this webhook time sensitive, add `?time_sensitive=true` to the URL you give Stripe.

## B. Your own handler, with readable amounts

When you already handle Stripe webhooks, send the push from there:
[`handler/app/api/stripe/webhook/route.ts`](handler/app/api/stripe/webhook/route.ts) is a Next.js route handler
that verifies the event with the `stripe` package and pushes formatted messages.

1. `npm install stripe`, and copy `handler/lib/notify.ts` and the route into your app.
2. Set `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` (from Stripe) and `HOOK2PUSH_URL` (and `HOOK2PUSH_SECRET` for a secured endpoint). Use an endpoint without a template ("From scratch").
3. Test it with the Stripe CLI:
   ```sh
   stripe listen --forward-to localhost:3000/api/stripe/webhook
   stripe trigger checkout.session.completed
   ```

### The notifications

> **New order**
> ana@example.com paid CHF 89.00

> **Payment failed** (time sensitive)
> ana@example.com · CHF 29.00
