# Go

A standard-library `Notify()` function. Copy it into your project.

## Try it in 3 steps

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com) and copy its URL.
2. Export `HOOK2PUSH_URL` (and `HOOK2PUSH_SECRET` for a secured endpoint).
3. Run it:
   ```sh
   go run . "Deploy finished" "api v2.4.1 is live"
   ```

In your code:

```go
Notify(ctx, Push{Title: "New order", Body: "#1042 · 89.00 CHF", URL: "https://yourapp.com/admin/orders/1042"})
Notify(ctx, Push{Title: "Checkout is failing", Body: "12 declined payments in 5 minutes", TimeSensitive: true})
```

## The notification

> **Deploy finished**
> api v2.4.1 is live

`Notify()` never returns an error: it uses a 3 second timeout and logs when the push could not be sent.
To keep a request handler fast, call it in a goroutine with `context.WithoutCancel(r.Context())`.
