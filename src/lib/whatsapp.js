import { site } from '../content/site.js';

// Returns a wa.me link with the enquiry prefilled, or null when the form is not valid to send.
export function buildWhatsAppUrl({ name, message, consent }) {
  const n = (name ?? '').trim();
  const m = (message ?? '').trim();
  if (!consent || !n || !m) return null;
  const text = `Hello Dermalicious, I am ${n}.\n\n${m}`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
