import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch (error) {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  if (!email) {
    return Response.json({ error: "Email is required." }, { status: 400 });
  }

  // 后端终端打印
  console.log("New subscriber:", email);

  // 把邮箱加进 Resend 的订阅列表（Audience）
  const { data, error } = await resend.contacts.create({
    email,
    audienceId: process.env.RESEND_AUDIENCE_ID,
  });

  if (error) {
    console.error("Resend error:", error);
    return Response.json(
      { error: "Failed to add contact to Resend." },
      { status: 500 }
    );
  }

  return Response.json(
    { success: true, email, contactId: data?.id ?? null },
    { status: 201 }
  );
}
