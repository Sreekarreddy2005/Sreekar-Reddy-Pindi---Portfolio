export type EnquiryKind = "Business solution" | "Product collaboration" | "Research";
export const enquiryKinds: EnquiryKind[] = ["Business solution", "Product collaboration", "Research"];
export type Enquiry = { kind: EnquiryKind; name: string; email: string; workflow: string };

export const briefText = (e: Enquiry) =>
  [`Enquiry type: ${e.kind}`, `Name: ${e.name}`, `Reply to: ${e.email}`, "", e.workflow].join("\n");

export const mailto = (to: string, e: Enquiry) =>
  `mailto:${to}?subject=${encodeURIComponent(`${e.kind} enquiry from ${e.name}`)}&body=${encodeURIComponent(briefText(e))}`;

export function validate(e: Enquiry): Partial<Record<"name" | "email" | "workflow", string>> {
  const errors: Partial<Record<"name" | "email" | "workflow", string>> = {};
  if (!e.name.trim()) errors.name = "Add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email.trim())) errors.email = "Add an email address I can reply to.";
  if (e.workflow.trim().length < 20) errors.workflow = "Tell me about your requirement in a sentence or two (20 characters or more).";
  return errors;
}
