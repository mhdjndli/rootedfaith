import { PROGRAM_LABELS, type Inquiry } from "@/lib/store";
import { EMAIL, SCHOOL_NAME, SITE_URL } from "@/lib/site";

// Emails the school a copy of every inquiry submitted on the website, via
// Resend's HTTP API (https://resend.com/docs/api-reference/emails/send-email).
//
// Railway variables:
//   RESEND_API_KEY      required; without it no email is sent
//   INQUIRY_EMAIL_TO    optional; comma-separated, defaults to the school email
//   INQUIRY_EMAIL_FROM  optional; defaults to Resend's shared test sender,
//                       which only delivers to the Resend account's own email.
//                       Once rootedfaith.ca is verified in Resend, set it to
//                       e.g. "Rooted Faith Website <inquiries@rootedfaith.ca>".

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM = "Rooted Faith Website <onboarding@resend.dev>";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function buildInquiryEmail(inq: Inquiry) {
  const parent = oneLine(`${inq.parentFirstName} ${inq.parentLastName}`);
  const child = oneLine(`${inq.childFirstName} ${inq.childLastName}`);
  const program = inq.program ? PROGRAM_LABELS[inq.program] : "Not specified";
  const received = new Date(inq.createdAt).toLocaleString("en-CA", {
    timeZone: "America/Toronto",
    dateStyle: "full",
    timeStyle: "short",
  });

  const rows: [string, string][] = [
    ["Parent", parent],
    ["Email", inq.email],
    ["Phone", inq.phone],
    ["Child", child],
    ["Child's date of birth", inq.childDob],
    ["Program", program],
    ["Expected start", inq.expectedStartDate],
    ["Wants a tour", inq.wantsTour ? "Yes" : "No"],
    ["Heard about us", inq.source],
    ["Notes", inq.notes ?? "None"],
    ["Received", received],
  ];
  const adminUrl = `${SITE_URL}/admin/inquiry`;

  const subject = oneLine(`New inquiry: ${parent} (${program})`);

  const text = [
    `New inquiry from ${SITE_URL.replace("https://", "")}`,
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    `All inquiries: ${adminUrl}`,
    "Reply to this email to answer the parent directly.",
  ].join("\n");

  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#1f2a24;line-height:1.5">
<h2 style="margin:0 0 12px;font-size:20px;color:#22604A">New inquiry from the website</h2>
<table cellpadding="6" cellspacing="0" style="border-collapse:collapse">
${rows
  .map(
    ([label, value]) =>
      `<tr><td style="color:#5b6660;vertical-align:top;white-space:nowrap">${escapeHtml(label)}</td><td style="vertical-align:top"><strong>${escapeHtml(value).replace(/\n/g, "<br>")}</strong></td></tr>`,
  )
  .join("\n")}
</table>
<p style="margin:16px 0 4px"><a href="${adminUrl}" style="color:#2F7A5D">Open all inquiries in the admin</a></p>
<p style="margin:0;color:#5b6660">Reply to this email to answer the parent directly.</p>
<p style="margin:16px 0 0;color:#8a948e;font-size:12px">${escapeHtml(SCHOOL_NAME)}</p>
</div>`;

  return { subject, text, html };
}

/**
 * Sends the school a copy of a newly submitted inquiry. Never throws: the
 * inquiry is already saved, and a failed email must not fail the form.
 */
export async function sendInquiryNotification(inq: Inquiry): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.warn(
      `Inquiry ${inq.id} saved, but no email sent: RESEND_API_KEY is not set`,
    );
    return;
  }

  const to = (process.env.INQUIRY_EMAIL_TO || EMAIL)
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  const from = process.env.INQUIRY_EMAIL_FROM || DEFAULT_FROM;
  const { subject, text, html } = buildInquiryEmail(inq);

  try {
    const res = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `inquiry-${inq.id}`,
      },
      body: JSON.stringify({ from, to, subject, text, html, reply_to: inq.email }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(
        `Inquiry ${inq.id} saved, but the email failed (${res.status}): ${detail.slice(0, 300)}`,
      );
    }
  } catch (err) {
    console.error(
      `Inquiry ${inq.id} saved, but the email failed:`,
      err instanceof Error ? err.message : err,
    );
  }
}
