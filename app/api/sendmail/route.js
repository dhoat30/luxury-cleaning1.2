import { after, NextResponse } from "next/server";
import {
  buildConfirmationEmail,
  isValidRecipient,
} from "@/utlis/confirmationEmail";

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
const CONFIRMATION_FROM = `Luxury Cleaning <info@${DOMAIN}>`;

const sendWithMailgun = async (fields) => {
  const response = await fetch(`https://api.mailgun.net/v3/${DOMAIN}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`api:${API_KEY}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams(fields),
  });

  return { response, responseText: await response.text() };
};

// A failed confirmation is only logged. The enquiry itself has already reached
// the team, so the customer shouldn't see an error.
const sendConfirmation = async (email, confirmation) => {
  try {
    const { response, responseText } = await sendWithMailgun({
      from: CONFIRMATION_FROM,
      to: email,
      "h:Reply-To": MAIL_TO,
      ...buildConfirmationEmail(confirmation),
    });

    if (!response.ok) {
      console.error("Confirmation email error:", response.status, responseText);
    }
  } catch (error) {
    console.error("Confirmation email error:", error);
  }
};

export async function GET() {
  return NextResponse.json({ success: true });
}

export async function POST(req) {
  const { email, message, formName, confirmation } = await req.json();

  if (!DOMAIN || !API_KEY || !MAIL_FROM) {
    return NextResponse.json(
      { success: false, message: "Mail service is not configured." },
      { status: 500 }
    );
  }

  try {
    const { response, responseText } = await sendWithMailgun({
      from: MAIL_FROM,
      to: MAIL_TO,
      subject: formName || "Website form submission",
      text: `${message || ""}`,
      ...(email && { "h:Reply-To": email }),
    });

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

    if (confirmation && isValidRecipient(email)) {
      after(() => sendConfirmation(email, confirmation));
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
