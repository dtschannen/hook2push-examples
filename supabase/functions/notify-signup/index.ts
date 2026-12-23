// Supabase Edge Function, called by a Database Webhook on INSERT into public.profiles.
// Turns the row into a readable push. Secrets: supabase secrets set HOOK2PUSH_URL=... HOOK2PUSH_SECRET=...

type WebhookPayload = {
  type: "INSERT" | "UPDATE" | "DELETE";
  table: string;
  schema: string;
  record: Record<string, unknown> | null;
  old_record: Record<string, unknown> | null;
};

Deno.serve(async (req) => {
  const { type, table, record } = (await req.json()) as WebhookPayload;
  const endpoint = Deno.env.get("HOOK2PUSH_URL");
  const secret = Deno.env.get("HOOK2PUSH_SECRET");
  if (!endpoint || type !== "INSERT" || !record) return new Response(null, { status: 204 });

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(secret ? { Authorization: `Bearer ${secret}` } : {}) },
      body: JSON.stringify({
        title: "New signup",
        body: `${record.email ?? record.id} joined (${table})`,
      }),
      signal: AbortSignal.timeout(3000),
    });
    return new Response(await res.text(), { status: res.ok ? 200 : 502 });
  } catch (error) {
    // a failed notification must not fail the insert; the webhook only logs this response
    return new Response(String(error), { status: 502 });
  }
});
