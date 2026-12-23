import { after } from "next/server";
import { notify } from "@/lib/notify";

// POST /api/signup — creates the account, answers at once, then sends the push.
export async function POST(request: Request) {
  const { email, plan } = (await request.json()) as { email: string; plan: string };

  // ... create the user in your database here ...

  // after() runs once the response is sent, so the push never slows down the signup.
  after(() =>
    notify({
      title: "New signup",
      body: `${email} chose the ${plan} plan`,
      url: "https://yourapp.com/admin/users",
    }),
  );

  return Response.json({ ok: true }, { status: 201 });
}
