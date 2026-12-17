/* Sends waitlist emails through Resend (https://resend.com).
   Nothing is sent unless RESEND_API_KEY is set, so the form keeps working without it.
   Env vars:
   - RESEND_API_KEY   API key from Resend
   - MAIL_FROM        sender on a verified domain, e.g. "Rollit <hello@rollit.cc>"
   - MAIL_REPLY_TO    optional reply-to address for the welcome email
   - LEADS_NOTIFY_TO  where to send a note about each new sign-up (comma separated) */

import type { Lead } from "./leads";
import { content } from "./content";

const FACEBOOK = "https://www.facebook.com/profile.php?id=100070264417055";
const LOGO = "https://www.rollit.cc/images/logo-color.png";

// The logo inline with the text, in place of the word "Rollit".
function logo(height = 26) {
  return `<img src="${LOGO}" alt="Rollit" height="${height}" style="height:${height}px;width:auto;vertical-align:middle;border:0;display:inline-block">`;
}

function esc(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

async function send(payload: Record<string, unknown>) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

function shell(dir: "rtl" | "ltr", inner: string) {
  return `<!doctype html><html dir="${dir}"><body style="margin:0;background:#f4f5ec;font-family:Arial,Helvetica,sans-serif;color:#11160b">
<div style="max-width:560px;margin:0 auto;padding:32px 20px">
<div style="background:#11160b;border-radius:16px 16px 0 0;padding:22px 28px;text-align:${dir === "rtl" ? "right" : "left"}">${logo(44)}</div>
<div style="background:#ffffff;border-radius:0 0 16px 16px;padding:28px;font-size:16px;line-height:1.7;text-align:${dir === "rtl" ? "right" : "left"}">${inner}</div>
</div></body></html>`;
}

function welcome(lead: Lead) {
  const en = lead.lang === "en";
  const name = esc(lead.name);
  if (en) {
    return {
      subject: "You're on the Rollit waitlist",
      html: shell(
        "ltr",
        `<p>Hi ${name},</p>
<p>Thanks for joining the ${logo()} waitlist. We'll let you know first when orders open, with a launch price for early sign-ups.</p>
<p>Meanwhile you can follow the build on <a href="${FACEBOOK}" style="color:#11160b">our Facebook page</a>.</p>
<p><b>Keep on roll</b><br>Zohar, ${logo()}</p>
<p style="font-size:13px;color:#545e48">Signed up by mistake or want off the list? Just reply to this email.</p>`,
      ),
      text: `Hi ${lead.name},\n\nThanks for joining the Rollit waitlist. We'll let you know first when orders open, with a launch price for early sign-ups.\n\nFollow the build: ${FACEBOOK}\n\nKeep on roll,\nZohar, Rollit\n\nWant off the list? Just reply to this email.`,
    };
  }
  return {
    subject: "נרשמת לרשימת ההמתנה של Rollit",
    html: shell(
      "rtl",
      `<p>היי ${name},</p>
<p>תודה שהצטרפת לרשימת ההמתנה של ${logo()}. כשההזמנות ייפתחו, נעדכן אותך לפני כולם, כולל מחיר השקה שמור לרשימת ההמתנה.</p>
<p>בינתיים אפשר לעקוב אחרי התהליך <a href="${FACEBOOK}" style="color:#11160b">בעמוד הפייסבוק שלנו</a>.</p>
<p><b dir="ltr">Keep on roll</b><br>זוהר, ${logo()}</p>
<p style="font-size:13px;color:#545e48">נרשמת בטעות או רוצה לצאת מהרשימה? פשוט משיבים למייל הזה.</p>`,
    ),
    text: `היי ${lead.name},\n\nתודה שהצטרפת לרשימת ההמתנה של Rollit. כשההזמנות ייפתחו, נעדכן אותך לפני כולם, כולל מחיר השקה שמור לרשימת ההמתנה.\n\nאפשר לעקוב אחרי התהליך: ${FACEBOOK}\n\nKeep on roll,\nזוהר, Rollit\n\nרוצה לצאת מהרשימה? פשוט משיבים למייל הזה.`,
  };
}

function notice(lead: Lead) {
  const usage = content.he.form.scooterUsageOptions.find((o) => o.value === lead.scooterUsage)?.label ?? lead.scooterUsage;
  const rows: [string, string][] = [
    ["שם", lead.name],
    ["אימייל", lead.email],
    ["גיל", lead.age != null ? String(lead.age) : "-"],
    ["עיר", lead.city || "-"],
    ["שימוש בקורקינט", usage],
    ["דגם", lead.scooterModel || "-"],
    ["שפה", lead.lang === "en" ? "אנגלית" : "עברית"],
  ];
  return {
    subject: `הרשמה חדשה לרשימת ההמתנה: ${lead.name}`,
    html: shell(
      "rtl",
      `<p style="font-weight:700;font-size:18px">הרשמה חדשה לרשימת ההמתנה</p><table style="border-collapse:collapse">${rows
        .map(([k, v]) => `<tr><td style="padding:4px 0 4px 16px;color:#545e48">${k}</td><td style="padding:4px 0">${esc(v)}</td></tr>`)
        .join("")}</table>`,
    ),
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
  };
}

export async function sendLeadEmails(lead: Lead) {
  if (!process.env.RESEND_API_KEY) return;
  const from = process.env.MAIL_FROM || "Rollit <hello@rollit.cc>";
  const replyTo = process.env.MAIL_REPLY_TO;
  const notifyTo = (process.env.LEADS_NOTIFY_TO || "").split(",").map((s) => s.trim()).filter(Boolean);
  const jobs: Promise<void>[] = [send({ from, to: [lead.email], ...(replyTo ? { reply_to: replyTo } : {}), ...welcome(lead) })];
  if (notifyTo.length) jobs.push(send({ from, to: notifyTo, reply_to: lead.email, ...notice(lead) }));
  const results = await Promise.allSettled(jobs);
  for (const r of results) if (r.status === "rejected") console.error("Lead email failed:", r.reason);
}
