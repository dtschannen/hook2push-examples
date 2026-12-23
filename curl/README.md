# curl and bash

Send a push from any shell script, and wrap a cron job so you hear when it finishes or fails.

## Try it in 3 steps

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com) and copy its URL.
2. Export it (and the secret, if you switched the endpoint to Secured):
   ```sh
   export HOOK2PUSH_URL="https://hook2push.com/h/<token>"
   export HOOK2PUSH_SECRET="whsec_..."   # only for a secured endpoint
   ```
3. Send one:
   ```sh
   ./notify.sh "Backup finished" "4.2 GB in 3m 12s"
   ```

The one-liner without the script:

```sh
curl "$HOOK2PUSH_URL" -H "Authorization: Bearer $HOOK2PUSH_SECRET" \
  -d title="Backup finished" -d body="4.2 GB in 3m 12s"
```

## The notification

> **Backup finished**
> 4.2 GB in 3m 12s

## Cron: success and failure

`run-and-notify.sh` runs any command, passes its output through, and pushes the result with the duration.
It exits with the command's own status.

```sh
./run-and-notify.sh "Nightly backup" /usr/local/bin/backup.sh
```

> **Nightly backup finished**
> Took 3m 12s

> **Nightly backup failed**
> Exit 1 after 0m 4s: rsync: connection refused

In a crontab, set the variables at the top (cron does not read your shell profile):

```cron
HOOK2PUSH_URL=https://hook2push.com/h/<token>
HOOK2PUSH_SECRET=whsec_...

0 3 * * * /opt/hook2push/run-and-notify.sh "Nightly backup" /usr/local/bin/backup.sh
```

Or, without the wrapper:

```cron
0 3 * * * /usr/local/bin/backup.sh && /opt/hook2push/notify.sh "Backup finished" || /opt/hook2push/notify.sh "Backup failed"
```

Both scripts send form fields (`title`, `body`, `url`), use a 3 second timeout and never fail because of the notification.
