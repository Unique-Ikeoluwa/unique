import { Resend } from "resend";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "ikeoluwaadegbite@gmail.com",
      replyTo: email,
      subject: `New message from ${name} — Portfolio`,
      html: `
        <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;">
          <h2 style="color:#4f46e5;margin-bottom:4px;">New Portfolio Message</h2>
          <p style="color:#64748b;margin-bottom:24px;font-size:14px;">Someone reached out via your portfolio contact form.</p>
          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:8px 0;font-size:13px;color:#94a3b8;width:80px;">Name</td>
              <td style="padding:8px 0;font-size:14px;font-weight:600;color:#0f172a;">${name}</td>
            </tr>
            <tr>
              <td style="padding:8px 0;font-size:13px;color:#94a3b8;">Email</td>
              <td style="padding:8px 0;font-size:14px;color:#4f46e5;">
                <a href="mailto:${email}" style="color:#4f46e5;">${email}</a>
              </td>
            </tr>
          </table>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;"/>
          <p style="font-size:13px;color:#94a3b8;margin-bottom:8px;">Message</p>
          <p style="font-size:15px;color:#1e293b;line-height:1.7;white-space:pre-wrap;">${message}</p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0;"/>
          <p style="font-size:12px;color:#cbd5e1;">Sent from your portfolio at unique-ikeoluwa.vercel.app</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact form error:", err);
    return NextResponse.json({ error: "Failed to send message." }, { status: 500 });
  }
}
