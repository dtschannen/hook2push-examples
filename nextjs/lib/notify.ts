// Sends one push through hook2push. Works in Node 18+, Bun, Deno and edge runtimes.
// Reads HOOK2PUSH_URL and, for a secured endpoint, HOOK2PUSH_SECRET.

export type Push = {
  title: string; // up to 120 characters
  body?: string; // up to 1,000 characters
  url?: string; // https:// link opened on tap
  timeSensitive?: boolean; // breaks through Focus; only for events that cannot wait
};

export async function notify({ title, body, url, timeSensitive }: Push): Promise<void> {
  const endpoint = process.env.HOOK2PUSH_URL;
  if (!endpoint) return;
  const secret = process.env.HOOK2PUSH_SECRET;
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...(secret ? { Authorization: `Bearer ${secret}` } : {}) },
      body: JSON.stringify({ title, body, url, time_sensitive: timeSensitive || undefined }),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) console.warn(`hook2push: ${res.status} ${await res.text()}`);
  } catch (error) {
    // a failed notification must not fail the action that triggered it
    console.warn("hook2push: notification not sent", error);
  }
}
