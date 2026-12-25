import nodemailer from "nodemailer";

/** Sends the alert for a new enquiry. Does nothing until SMTP_URL and LEAD_TO are set. */
export async function emailOwner(lead: { name: string; phone: string; email: string; details: string }) {
  const { SMTP_URL, LEAD_TO, LEAD_FROM } = process.env;
  if (!SMTP_URL || !LEAD_TO) return;
  await nodemailer.createTransport(SMTP_URL).sendMail({
    from: LEAD_FROM || LEAD_TO,
    to: LEAD_TO,
    replyTo: lead.email || undefined,
    subject: "Website quote request",
    text: `Name: ${lead.name}\nPhone: ${lead.phone}\nEmail: ${lead.email}\n\n${lead.details}\n`,
  });
}
