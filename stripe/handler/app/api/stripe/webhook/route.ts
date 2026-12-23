import { after } from "next/server";
import Stripe from "stripe";
import { notify } from "@/lib/notify";

// POST /api/stripe/webhook — your own Stripe webhook handler, with a push for the events you care about.
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

// shortcut: divides by 100, wrong for zero-decimal currencies such as JPY; use Stripe's currency list if you sell in them.
const money = (cents: number | null, currency: string | null) =>
  new Intl.NumberFormat("en", { style: "currency", currency: currency ?? "usd" }).format((cents ?? 0) / 100);

export async function POST(request: Request) {
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      await request.text(),
      request.headers.get("stripe-signature") ?? "",
      process.env.STRIPE_WEBHOOK_SECRET!,
    );
  } catch {
    return new Response("Bad signature", { status: 400 });
  }

  // ... your own handling of the event (fulfil the order, update the subscription) ...

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    after(() =>
      notify({
        title: "New order",
        body: `${session.customer_details?.email ?? "Someone"} paid ${money(session.amount_total, session.currency)}`,
        url: typeof session.payment_intent === "string" ? `https://dashboard.stripe.com/payments/${session.payment_intent}` : undefined,
      }),
    );
  }

  if (event.type === "invoice.payment_failed") {
    const invoice = event.data.object;
    after(() =>
      notify({
        title: "Payment failed",
        body: `${invoice.customer_email ?? "A customer"} · ${money(invoice.amount_due, invoice.currency)}`,
        url: invoice.hosted_invoice_url ?? undefined,
        timeSensitive: true,
      }),
    );
  }

  return Response.json({ received: true });
}
