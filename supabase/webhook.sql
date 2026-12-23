-- The same Database Webhook as the dashboard steps in README.md, as SQL.
-- Replace the URL and the secret, run it in the SQL editor, and do not commit the filled-in file.
-- Arguments: url, method, headers (JSON), query parameters (JSON), timeout in milliseconds.

create trigger "hook2push_new_profile" after insert
on "public"."profiles" for each row
execute function "supabase_functions"."http_request"(
  'https://hook2push.com/h/<token>',
  'POST',
  '{"Content-Type":"application/json","Authorization":"Bearer whsec_..."}',
  '{}',
  '3000'
);
