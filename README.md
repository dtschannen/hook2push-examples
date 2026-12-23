# hook2push examples

[hook2push](https://hook2push.com) turns one HTTP request into a native push notification on your iPhone or Mac.
Create an endpoint in the app or at [app.hook2push.com](https://app.hook2push.com), give it your own icon, and
`POST` to its URL from your code, a cron job, a CI run or a platform's webhook: a new signup, a paid order or a failed
job shows up on your lock screen a moment later. This repository has one small, copy-pasteable example per stack.

| Example | What it shows |
| ------- | ------------- |
| [curl and bash](curl) | One-liner, a `notify.sh` script, and a cron wrapper that pushes success or failure |
| [Node.js / TypeScript](node) | A dependency-free `notify()` on `fetch` |
| [Next.js](nextjs) | Route handler that pushes on a new signup, after the response |
| [Supabase](supabase) | Database Webhook straight to hook2push, and an Edge Function variant |
| [Stripe](stripe) | Stripe's webhook pointed at an endpoint with the Stripe template, and a handler variant |
| [Python](python) | `notify()` with requests, and a context manager for long jobs |
| [Go](go) | Standard-library `Notify()` |
| [PHP and Laravel](php) | Plain PHP with curl, and a Laravel listener on `Registered` |
| [Ruby](ruby) | `Hook2Push.notify` on Net::HTTP, with a Rails callback |
| [GitHub Actions](github-actions) | Push when a workflow fails or a release is tagged |
| [Claude Code](claude-code) | `Stop` and `Notification` hooks that push when Claude finishes or needs you |
| [n8n](n8n) | Importable workflow with an HTTP Request node |

## The request in one paragraph

`POST https://hook2push.com/h/<token>` with JSON, form fields or query parameters: `title` (up to 120 characters),
`body` (up to 1,000), `url` (an `https://` link opened on tap) and `time_sensitive` (`true` breaks through Focus).
A secured endpoint also needs `Authorization: Bearer <secret>` or a signature. The full reference, every response and
the templates for platforms are in the [documentation](https://hook2push.com/docs).

Every example reads the endpoint from `HOOK2PUSH_URL` and the secret from `HOOK2PUSH_SECRET`. Keep both out of your
repository, send from the server (never from browser code), and use a short timeout so a push never breaks the action
that triggered it.

Prefer not to write code? There is a [command line tool](https://github.com/dtschannen/hook2push-cli), a
[GitHub Action](https://github.com/dtschannen/hook2push-action), an [MCP server](https://github.com/dtschannen/hook2push-mcp)
and a [skill for coding agents](https://github.com/dtschannen/hook2push-skills).

Get the app on the [App Store](https://apps.apple.com/app/id6839265008).

## License

[MIT](LICENSE) © Lemon Juice GmbH
