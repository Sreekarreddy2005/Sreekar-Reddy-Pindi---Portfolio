import type { Enquiry, EnquiryKind } from "./brief";

export const endpoint = "https://api.web3forms.com/submit";

const subjects: Record<EnquiryKind, string> = {
  "Business solution": "New Business Enquiry",
  "Product collaboration": "New Collaboration Enquiry",
  Research: "New Research Enquiry",
};

/** Indian time, whatever the visitor's own clock is set to, because that is where it is read. */
export const submittedAt = (when: Date) =>
  `${new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeStyle: "short", timeZone: "Asia/Kolkata" }).format(when)} IST`;

/**
 * The service lists these fields in the email in this order, using the names as labels.
 * `replyto` sets the Reply-To header; there is no `email` field, so the address appears once.
 */
export const payload = (key: string, e: Enquiry, botcheck: boolean, when = new Date()) => ({
  access_key: key,
  subject: `${subjects[e.kind]} | Sreekar Portfolio | ${e.name.trim()}`,
  from_name: "Sreekar Portfolio",
  replyto: e.email.trim(),
  botcheck,
  "Enquiry Type": e.kind,
  "Full Name": e.name.trim(),
  "Email Address": e.email.trim(),
  "Enquiry Message": e.workflow.trim(),
  "Submitted On": submittedAt(when),
});

/** True only when the service confirms it accepted the message. */
export async function sendEnquiry(key: string, e: Enquiry, botcheck: boolean): Promise<boolean> {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload(key, e, botcheck)),
      signal: AbortSignal.timeout(15000),
    });
    const data = (await response.json()) as { success?: boolean };
    return response.ok && data.success === true;
  } catch {
    return false;
  }
}
