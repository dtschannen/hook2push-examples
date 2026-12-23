# Claude Code hooks

Walk away from a long Claude Code task: get a push on your phone when Claude finishes (`Stop`) or needs your
permission (`Notification` with the `permission_prompt` type).

| File | What it is |
| ---- | ---------- |
| `.claude/settings.json` | The `Stop` and `Notification` hooks |
| `.claude/hooks/hook2push.sh` | Reads the hook's JSON from stdin and sends the push (needs `jq` and `curl`) |

## Try it in 3 steps

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com) and copy its URL.
2. Export the URL (and the secret, for a secured endpoint) in your shell profile, so Claude Code and its hooks see it:
   ```sh
   export HOOK2PUSH_URL="https://hook2push.com/h/<token>"
   export HOOK2PUSH_SECRET="whsec_..."
   ```
3. Copy `.claude/` into your project (merge `hooks` into an existing `settings.json`), make the script executable with
   `chmod +x .claude/hooks/hook2push.sh`, and start `claude`. `/hooks` shows the hooks it loaded.

For every project at once, put the script in `~/.claude/hooks/`, the `hooks` block in `~/.claude/settings.json`,
and use `~/.claude/hooks/hook2push.sh` as the command.

## The notifications

> **Claude Code · my-app**
> I've finished the refactoring. All 42 tests pass.

> **Claude Code · my-app**
> Claude needs your permission to use Bash

`Stop` fires every time Claude finishes a response, which can add up quickly on the Free plan (100 pushes a month).
Keep only the `Notification` hook if you just want to know when Claude is waiting for you.
