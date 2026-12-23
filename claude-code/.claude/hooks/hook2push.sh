#!/usr/bin/env bash
# Claude Code hook: turns the Stop or Notification event on stdin into a push.
# Needs jq and curl. Reads HOOK2PUSH_URL and, for a secured endpoint, HOOK2PUSH_SECRET.
# Always exits 0, so a failed push never blocks Claude.

[ -n "${HOOK2PUSH_URL:-}" ] || exit 0

payload=$(jq -c '{
  title: ("Claude Code · " + (.cwd // "" | split("/") | last)),
  body: ((if .hook_event_name == "Stop" then (.last_assistant_message // "Finished") else (.message // "Needs your attention") end)[0:300])
}') || exit 0

auth=()
[ -n "${HOOK2PUSH_SECRET:-}" ] && auth=(-H "Authorization: Bearer $HOOK2PUSH_SECRET")

curl -fsS --max-time 3 -o /dev/null -H "Content-Type: application/json" "${auth[@]}" -d "$payload" "$HOOK2PUSH_URL" >&2 || true
exit 0
