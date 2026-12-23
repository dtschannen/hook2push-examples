# Supabase: push on a new row

Two ways to get a push when a row is inserted, for example into `public.profiles` on every signup.

## A. Database Webhook straight to hook2push (no code)

hook2push has a **Supabase** template that reads Supabase's webhook payload
(`{"type": "INSERT", "table": "profiles", "record": {...}}`).

1. Create an endpoint in the hook2push app or at [app.hook2push.com](https://app.hook2push.com), pick the **Supabase** template, and switch it to **Secured**. Copy the URL and the secret.
2. In the Supabase dashboard, open **Database Webhooks** and create one:
   - Table `public.profiles`, event **Insert**
   - Type **HTTP Request**, method `POST`, URL: your endpoint URL
   - HTTP header `Authorization` with the value `Bearer whsec_...`
3. Insert a row. ([`webhook.sql`](webhook.sql) creates the same webhook in SQL.)

### The notification

> **INSERT on profiles**
> 7c1e8a11-4a7c-4a53-9f0e-2f1d7c1e8a11

The template sends `{{type}} on {{table}}` as the title and `{{record.id}}` as the body. Edit the texts in the
endpoint to show other columns, for example `{{record.email}}`.

## B. Edge Function for a custom message

[`functions/notify-signup/index.ts`](functions/notify-signup/index.ts) receives the same webhook and writes its own text.
Use an endpoint without a template ("From scratch").

1. Store the endpoint in the function's secrets:
   ```sh
   supabase secrets set HOOK2PUSH_URL=https://hook2push.com/h/<token> HOOK2PUSH_SECRET=whsec_...
   ```
2. Deploy it: `supabase functions deploy notify-signup`
3. Create the Database Webhook as in A, but with the type **Supabase Edge Functions**, the function `notify-signup`,
   and the auth header with the service key that the dashboard offers.

### The notification

> **New signup**
> ana@example.com joined (profiles)
