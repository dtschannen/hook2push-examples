"""Send a push through hook2push. Reads HOOK2PUSH_URL and, for a secured endpoint, HOOK2PUSH_SECRET."""

import os
import time
from contextlib import contextmanager

import requests


def notify(title, body=None, url=None, time_sensitive=False):
    """Send one push. Never raises: a failed notification must not fail the caller."""
    endpoint = os.environ.get("HOOK2PUSH_URL")
    if not endpoint:
        return
    secret = os.environ.get("HOOK2PUSH_SECRET")
    headers = {"Authorization": f"Bearer {secret}"} if secret else {}
    payload = {"title": title, "body": body, "url": url}
    if time_sensitive:
        payload["time_sensitive"] = True
    try:
        response = requests.post(endpoint, json=payload, headers=headers, timeout=3)
        if not response.ok:
            print(f"hook2push: {response.status_code} {response.text}")
    except requests.RequestException as error:
        print(f"hook2push: notification not sent ({error})")


def _duration(seconds):
    minutes, seconds = divmod(int(seconds), 60)
    return f"{minutes}m {seconds}s"


@contextmanager
def notify_job(name, url=None):
    """Push when the block finishes or fails, with the duration. Exceptions are re-raised."""
    start = time.monotonic()
    try:
        yield
    except Exception as error:
        took = _duration(time.monotonic() - start)
        notify(f"{name} failed", f"{type(error).__name__}: {error} (after {took})", url)
        raise
    notify(f"{name} finished", f"Took {_duration(time.monotonic() - start)}", url)
