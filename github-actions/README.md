# GitHub Actions

Get a push when a workflow fails, with a link to the run. [`ci-notify.yml`](ci-notify.yml) shows a plain `curl` step
and the same with the [dtschannen/hook2push-action](https://github.com/dtschannen/hook2push-action).

## Try it in 3 steps

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com) and copy its URL.
2. In the repository, open **Settings → Secrets and variables → Actions** and add `HOOK2PUSH_URL`
   (and `HOOK2PUSH_SECRET` for a secured endpoint).
3. Add the step at the end of a job:
   ```yaml
   - name: Push on failure
     if: failure()
     uses: dtschannen/hook2push-action@v1
     with:
       url: ${{ secrets.HOOK2PUSH_URL }}
       secret: ${{ secrets.HOOK2PUSH_SECRET }}
   ```

## The notification

> **your-org/your-repo: CI failed**
> CI on main (a155b5e4c2f0...)

Tapping it opens the workflow run.

To be told about every run without touching the workflows, use a repository webhook instead:
create the endpoint with the **GitHub Actions** template and point a webhook for "Workflow runs" at it.
