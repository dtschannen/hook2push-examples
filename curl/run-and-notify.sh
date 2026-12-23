#!/usr/bin/env bash
# Usage: run-and-notify.sh <job name> <command> [args...]
# Runs the command, then pushes "finished" or "failed" with the duration.
# Exits with the command's own status, so cron still sees the failure.

name=$1
shift
here=$(cd "$(dirname "$0")" && pwd)
log=$(mktemp)
start=$(date +%s)

"$@" 2>&1 | tee "$log"
status=${PIPESTATUS[0]}

took=$(( $(date +%s) - start ))
duration="$((took / 60))m $((took % 60))s"

if [ "$status" -eq 0 ]; then
  "$here/notify.sh" "$name finished" "Took $duration"
else
  "$here/notify.sh" "$name failed" "Exit $status after $duration: $(tail -n 1 "$log")"
fi

rm -f "$log"
exit "$status"
