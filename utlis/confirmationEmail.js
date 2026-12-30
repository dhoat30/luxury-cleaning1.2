// Builds the confirmation email customers get after submitting a form.
//
// The recipient and values come from a public form, so anyone could try to use
// this to send spam. Only the fields listed here are included, values are
// length-limited and escaped, and links are removed.
const FIELDS = [
  ["service", "Service", 60],
  ["service_frequency", "How often", 40],
  ["package", "Package", 40],
  ["first_name", "First name", 40],
  ["last_name", "Last name", 40],
  ["email", "Email", 254],
  ["phone", "Phone", 30],
  ["address", "Property address", 200],
  ["message", "Your message", 2000],
];

const PHONE = process.env.PHONE || "07 572 2255";
const SITE_URL = "https://luxurycleaning.nz";

const QUOTE_STEPS = [
  "We'll be in touch to arrange your free home visit, at a time that suits.",
  "We see your home and give you one fixed price, in writing.",
  "Happy with it? We'll book you in. No obligation either way.",
];

// Bare domains only match common endings, so "arrival.Please" isn't removed
const LINK =
  /(?:https?:\/\/|www\.)\S+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|net|org|info|biz|io|co|nz|au|uk|ru|cn|xyz|top|site|online|shop|store|link|click|app|ly)\b(?:\/\S*)?/gi;
const EMAIL = /^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>".]{2,}$/;

const clean = (key, value, maxLength) => {
  const text = String(value ?? "").trim().slice(0, maxLength);
  return key === "email" ? text : text.replace(LINK, "[link removed]");
};

const escapeHtml = (value) =>
  value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
  );

export const isValidRecipient = (email) =>
  typeof email === "string" && email.length <= 254 && EMAIL.test(email);

export const buildConfirmationEmail = ({ type, details = {} }) => {
  const isQuote = type === "quote";
  const rows = FIELDS.map(([key, label, maxLength]) => [
    label,
    clean(key, details[key], maxLength),
  ]).filter(([, value]) => value);

  const firstName = clean("first_name", details.first_name, 40);
  const greeting = firstName ? `Hi ${firstName},` : "Hi,";
  const intro = isQuote
    ? "Thanks for asking us for a quote. We've got your details and we'll get back to you personally, usually within a few hours."
    : "Thanks for your message. We've got it and we'll get back to you personally, usually within a few hours.";
  const closing = `Something not right, or want to add anything? Just reply to this email or call us on ${PHONE}.`;

  const text = [
    greeting,
    "",
    intro,
    "",
    "WHAT YOU SENT US",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    ...(isQuote
      ? ["", "WHAT HAPPENS NEXT", ...QUOTE_STEPS.map((step, i) => `${i + 1}. ${step}`)]
      : []),
    "",
    closing,
    "",
    "Luxury Cleaning",
    SITE_URL,
  ].join("\n");

  const heading = (title) =>
    `<h2 style="margin:32px 0 12px;font-size:17px;color:#1f1b16;">${title}</h2>`;

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:0;background:#fff8f4;font-family:Arial,Helvetica,sans-serif;color:#1f1b16;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fff8f4;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #eee3d3;border-radius:8px;">
<tr><td align="center" style="padding:22px;background:#17120a;border-radius:8px 8px 0 0;">
<img src="${SITE_URL}/logo.png" width="54" height="60" alt="Luxury Cleaning" style="display:block;color:#d8b66a;font-size:18px;"></td></tr>
<tr><td style="padding:32px 28px;font-size:16px;line-height:1.6;">
<p style="margin:0 0 14px;">${escapeHtml(greeting)}</p>
<p style="margin:0;">${intro}</p>
${heading("What you sent us")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #eee3d3;font-size:15px;line-height:1.5;">
${rows
  .map(
    ([label, value]) =>
      `<tr><td valign="top" width="140" style="padding:10px 12px 10px 0;border-bottom:1px solid #eee3d3;color:#6b5a45;">${label}</td><td valign="top" style="padding:10px 0;border-bottom:1px solid #eee3d3;word-break:break-word;">${escapeHtml(value).replace(/\r?\n/g, "<br>")}</td></tr>`
  )
  .join("\n")}
</table>
${
  isQuote
    ? `${heading("What happens next")}<ol style="margin:0;padding-left:22px;">${QUOTE_STEPS.map((step) => `<li style="margin-bottom:8px;">${step}</li>`).join("")}</ol>`
    : ""
}
<p style="margin:28px 0 0;">${closing}</p>
<p style="margin:20px 0 0;">Luxury Cleaning<br><a href="${SITE_URL}" style="color:#6b4300;">luxurycleaning.nz</a></p>
</td></tr></table>
</td></tr></table>
</body>
</html>`;

  return {
    subject: isQuote
      ? "We've got your quote request | Luxury Cleaning"
      : "We've got your message | Luxury Cleaning",
    text,
    html,
  };
};
