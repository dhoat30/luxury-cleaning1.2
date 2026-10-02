// Meta Lead tracking through the browser's GTM Meta Pixel tag.
// Server-side lead syncing is handled by HubSpot.
//
// GTM: trigger the Meta Pixel Lead tag on `meta_lead` and use
// `meta_event_id` for the tag's Event ID field.

const newEventId = () => {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
};

const lower = (value) => String(value || "").trim().toLowerCase();
const noSpace = (value) => lower(value).replace(/\s+/g, "");
const phoneDigits = (value) => {
  const digits = String(value || "").replace(/\D/g, "");
  if (!digits) return "";
  return digits.startsWith("0") ? `64${digits.slice(1)}` : digits;
};

// Normalized (un-hashed) advanced-matching fields. The Meta Pixel hashes these
// in the browser before they leave the page, so plain values here are fine.
const buildMetaUser = (formData) => ({
  em: lower(formData.email),
  ph: phoneDigits(formData.phone),
  fn: lower(formData.first_name || formData.firstname),
  ln: lower(formData.last_name || formData.lastname),
  ct: noSpace(formData.city),
  st: noSpace(formData.region),
  zp: noSpace(formData.postal_code),
  country: lower(formData.country || "NZ"),
});

export const trackMetaLead = async ({
  formData = {},
  eventName = "Lead",
} = {}) => {
  if (typeof window === "undefined") return;

  const eventId = newEventId();

  // Browser event via GTM.
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "meta_lead",
    meta_event_name: eventName,
    meta_event_id: eventId,
    meta_user: buildMetaUser(formData),
  });

};
