/** Proposed contract only; no data is persisted or transmitted by the lab. */
export type LeadStatus = "new" | "contacted" | "qualified" | "meeting-or-demo" | "proposal" | "won" | "lost";
export type Lead = {
  id: string; createdAt: string; updatedAt: string; status: LeadStatus;
  line: "services" | "saas"; name: string; company?: string; email?: string; phone?: string;
  service: string; industry?: string; modules?: string[]; need?: string;
  approximateEmployees?: string; branches?: string; sourcePath?: string;
  campaign?: Partial<Record<"source" | "medium" | "campaign" | "content" | "term", string>>;
  language: "es" | "en"; communicationPreference?: string;
  marketingConsent?: { granted: boolean; recordedAt: string; policyVersion: string };
};
export type Draft = { name: string; company: string; email: string; phone: string; service: string; need: string };
export type DraftErrors = Partial<Record<"name" | "contact" | "email" | "phone" | "service", string>>;
export function validateDraft(draft: Draft, lang: "es" | "en"): DraftErrors {
  const es = lang === "es"; const errors: DraftErrors = {};
  if (!draft.name.trim()) errors.name = es ? "Escribe tu nombre." : "Enter your name.";
  if (!draft.email.trim() && !draft.phone.trim()) errors.contact = es ? "Indica un correo o un teléfono." : "Enter an email or phone number.";
  if (draft.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) errors.email = es ? "Revisa el correo electrónico." : "Check your email address.";
  if (draft.phone.trim() && (!/^[+()\d .-]+$/.test(draft.phone.trim()) || draft.phone.replace(/\D/g, "").length < 7)) errors.phone = es ? "Revisa el número de teléfono." : "Check your phone number.";
  if (!draft.service) errors.service = es ? "Selecciona una opción." : "Select an option.";
  return errors;
}
