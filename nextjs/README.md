# Next.js: push on every new signup

A route handler that creates the account, answers the browser at once and sends the push afterwards with `after()` (Next.js 15.1 and later).

| File | What it is |
| ---- | ---------- |
| `lib/notify.ts` | The `notify()` helper (same as in [`node/`](../node)) |
| `app/api/signup/route.ts` | `POST /api/signup` with the push after the response |

## Try it in 3 steps

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com) and copy its URL.
2. Add it to `.env.local` (and to your host's environment variables, for example in Vercel):
   ```sh
   HOOK2PUSH_URL=https://hook2push.com/h/<token>
   HOOK2PUSH_SECRET=whsec_...   # only for a secured endpoint
   ```
   Do not prefix them with `NEXT_PUBLIC_`: the push is sent from the server, and the URL must never reach the browser.
3. Copy both files into your app (the import uses the default `@/` alias) and sign up:
   ```sh
   curl localhost:3000/api/signup -H "Content-Type: application/json" -d '{"email":"ana@example.com","plan":"Pro"}'
   ```

## The notification

> **New signup**
> ana@example.com chose the Pro plan

Tapping it opens `https://yourapp.com/admin/users`.
