export type Lead = {
  name: string;
  email: string;
  phone: string;
  /** A service id, or empty when the visitor is not sure yet. */
  interest: string;
  message: string;
};

export type LeadResult = "sent" | "not-connected";

/**
 * The only way the contact form submits. No backend is chosen yet, so nothing
 * is sent, and the form tells the visitor so. When there is one, send the lead
 * here (validating it again on the server), return "sent", and throw on failure.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function submitLead(lead: Lead): Promise<LeadResult> {
  return "not-connected";
}
