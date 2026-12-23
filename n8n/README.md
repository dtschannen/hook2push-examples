# n8n

[`hook2push-workflow.json`](hook2push-workflow.json) is a workflow with one **HTTP Request** node that sends a push.
Put the node at the end of any workflow, or copy it into an error workflow to hear about failed runs.

## Try it in 3 steps

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com) and copy its URL.
2. In n8n, open **Workflows → Import from file** and pick `hook2push-workflow.json`. In the **Send push (hook2push)** node:
   - replace `YOUR_TOKEN` in the URL with your endpoint URL;
   - for a secured endpoint, create a **Header Auth** credential with the name `Authorization` and the value
     `Bearer whsec_...` and select it; for an open endpoint, set **Authentication** to **None**.
3. Click **Execute workflow**.

The body is an expression, so it can use data from earlier nodes, for example
`{{ JSON.stringify({ title: 'New order', body: $json.email }) }}`. The node has a 3 second timeout and is set to continue
on error, so a failed push does not stop the workflow.

## The notification

> **n8n: Push with hook2push**
> Finished at 14:05
