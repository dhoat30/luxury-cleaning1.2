import { NextResponse } from "next/server";

const DOMAIN = process.env.MAILGUN_DOMAIN;
const API_KEY = process.env.MAILGUN_API_KEY;
const MAIL_TO =
  process.env.MAIL_TO ||
  process.env.emailTo ||
  process.env.NEXT_PUBLIC_EMAIL ||
  "info@luxurycleaning.nz";
const MAIL_FROM =
  process.env.MAILGUN_FROM ||
  (DOMAIN ? `Luxury Cleaning Website <postmaster@${DOMAIN}>` : "");

export async function GET() {
  return NextResponse.json({ success: true });
}

export async function POST(req) {
  const { email, message, formName } = await req.json();

  if (!DOMAIN || !API_KEY || !MAIL_FROM) {
    return NextResponse.json(
      { success: false, message: "Mail service is not configured." },
      { status: 500 }
    );
  }

  const url = `https://api.mailgun.net/v3/${DOMAIN}/messages`;
  const formData = new URLSearchParams();
  formData.append("from", MAIL_FROM);
  formData.append("to", MAIL_TO);
  formData.append("subject", formName || "Website form submission");
  formData.append("text", `${message || ""}`);

  if (email) {
    formData.append("h:Reply-To", email);
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(`api:${API_KEY}`).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: formData,
    });

    const responseText = await response.text();

    if (!response.ok) {
      console.error("Mailgun error:", response.status, responseText);
      return NextResponse.json(
        {
          success: false,
          message: `Mailgun API responded with status ${response.status}.`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true, message: responseText });
  } catch (error) {
    console.error("Sendmail route error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to send email." },
      { status: 500 }
    );
  }
}
