# Node.js and TypeScript (fetch)

A dependency-free `notify()` helper built on `fetch`. Copy `notify.ts` into your project; it works in Node 18+, Bun, Deno and edge runtimes.

## Try it in 3 steps

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com) and copy its URL.
2. Export `HOOK2PUSH_URL` (and `HOOK2PUSH_SECRET` for a secured endpoint).
3. Run it (Node 22.18+ runs TypeScript directly):
   ```sh
   node send.ts "Deploy finished" "api v2.4.1 is live"
   ```

In your code:

```ts
import { notify } from "./notify.ts";

await notify({ title: "New order", body: "#1042 · 89.00 CHF", url: "https://yourapp.com/admin/orders/1042" });
await notify({ title: "Checkout is failing", body: "12 declined payments in 5 minutes", timeSensitive: true });
```

## The notification

> **Deploy finished**
> api v2.4.1 is live

`notify()` never throws: it uses a 3 second timeout and logs a warning when the push could not be sent.
`npm install && npm run check` type-checks the example.
