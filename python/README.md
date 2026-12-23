# Python (requests)

`notify()` sends one push; `notify_job()` is a context manager that pushes when a long job finishes or fails.

## Try it in 3 steps

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com) and copy its URL.
2. Export `HOOK2PUSH_URL` (and `HOOK2PUSH_SECRET` for a secured endpoint) and install requests:
   ```sh
   pip install -r requirements.txt
   ```
3. Run the example: `python example.py`

In your code:

```python
from hook2push import notify, notify_job

notify("New signup", "ana@example.com chose the Pro plan", "https://yourapp.com/admin/users")

with notify_job("Nightly import"):
    run_import()  # if this raises, you get "Nightly import failed" and the exception is re-raised
```

## The notifications

> **Deploy finished**
> api v2.4.1 is live

> **Nightly import finished**
> Took 0m 2s

> **Nightly import failed**
> ConnectionError: database is unreachable (after 12m 3s)

`notify()` never raises: it uses a 3 second timeout and prints a line when the push could not be sent.
