import time

from hook2push import notify, notify_job

notify("Deploy finished", "api v2.4.1 is live", "https://yourapp.com/status")

with notify_job("Nightly import"):
    time.sleep(2)  # your long-running work
