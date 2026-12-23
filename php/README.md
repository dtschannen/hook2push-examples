# PHP and Laravel

| File | What it is |
| ---- | ---------- |
| `notify.php` | Plain PHP with the curl extension, no framework |
| `laravel/app/Support/Hook2Push.php` | The same for Laravel, on the HTTP client |
| `laravel/app/Listeners/NotifyNewSignup.php` | Pushes on Laravel's `Registered` event, after the response |
| `laravel/config/services.php` | The config entry that reads the environment |

## Plain PHP in 3 steps

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com) and copy its URL.
2. Export `HOOK2PUSH_URL` (and `HOOK2PUSH_SECRET` for a secured endpoint).
3. Run it: `php notify.php "Deploy finished" "api v2.4.1 is live"`, or `require 'notify.php';` and call
   `hook2push_notify('New order', '#1042 · 89.00 CHF', 'https://yourapp.com/admin/orders/1042');`

## Laravel in 3 steps

1. Add to `.env`:
   ```sh
   HOOK2PUSH_URL=https://hook2push.com/h/<token>
   HOOK2PUSH_SECRET=whsec_...   # only for a secured endpoint
   ```
2. Add the `hook2push` entry to `config/services.php` and copy `app/Support/Hook2Push.php` and `app/Listeners/NotifyNewSignup.php` into your app.
3. Register a user. Anywhere else: `Hook2Push::notify('Export ready', '1,204 rows');`

## The notifications

> **Deploy finished**
> api v2.4.1 is live

> **New signup**
> ana@example.com just registered

Both helpers use a 3 second timeout and only log when the push could not be sent.
