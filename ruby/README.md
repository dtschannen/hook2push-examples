# Ruby

A standard-library `Hook2Push.notify` (Net::HTTP, no gems). Copy `hook2push.rb` into your project, in Rails into `lib/`.

## Try it in 3 steps

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com) and copy its URL.
2. Export `HOOK2PUSH_URL` (and `HOOK2PUSH_SECRET` for a secured endpoint).
3. Run it:
   ```sh
   ruby hook2push.rb "Deploy finished" "api v2.4.1 is live"
   ```

In your code:

```ruby
Hook2Push.notify("New order", body: "#1042 · 89.00 CHF", url: "https://yourapp.com/admin/orders/1042")
Hook2Push.notify("Checkout is failing", body: "12 declined payments in 5 minutes", time_sensitive: true)
```

In Rails, send it after the record is saved, outside the request when you can (for example from a job):

```ruby
class User < ApplicationRecord
  after_create_commit { Hook2Push.notify("New signup", body: "#{email} chose the #{plan} plan") }
end
```

## The notification

> **Deploy finished**
> api v2.4.1 is live

`notify` never raises: it uses 3 second timeouts and prints a warning when the push could not be sent.
