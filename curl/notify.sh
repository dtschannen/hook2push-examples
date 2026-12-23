#!/usr/bin/env bash
# Usage: notify.sh <title> [body] [link]
# Sends one push through hook2push. Reads HOOK2PUSH_URL and, for a secured endpoint, HOOK2PUSH_SECRET.
# Never fails the caller: a failed notification only prints a line on stderr.

[ -n "${HOOK2PUSH_URL:-}" ] || exit 0

args=(--data-urlencode "title=$1")
[ -n "${2:-}" ] && args+=(--data-urlencode "body=$2")
[ -n "${3:-}" ] && args+=(--data-urlencode "url=$3")
[ -n "${HOOK2PUSH_SECRET:-}" ] && args+=(-H "Authorization: Bearer $HOOK2PUSH_SECRET")

curl -fsS --max-time 3 -o /dev/null "${args[@]}" "$HOOK2PUSH_URL" || echo "hook2push: notification not sent" >&2
exit 0
