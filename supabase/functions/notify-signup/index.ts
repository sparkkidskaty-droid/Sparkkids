// Supabase Edge Function: run when someone submits the contact form
// (INSERT into public.camp_interest, via a Database Webhook).
//
// Does three things:
//   1. Emails the camp inbox an alert (NOTIFY_EMAIL).
//   2. Emails the parent a confirmation in their language (record.lang).
//   3. Optionally appends the row to a Google Sheet (SHEET_WEBHOOK_URL).
//
// Secrets: RESEND_API_KEY, NOTIFY_EMAIL, SHEET_WEBHOOK_URL (optional)

import { Resend } from "npm:resend";

const resend = new Resend(Deno.env.get("RESEND_API_KEY") ?? "");
const notifyEmails = (Deno.env.get("NOTIFY_EMAIL") ?? "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const sheetUrl = (Deno.env.get("SHEET_WEBHOOK_URL") ?? "").trim();

// Verified domain: sparkkids.org. Parent confirmations deliver to any address.
const FROM = "Spark Kids <signups@sparkkids.org>";

// Same link as lib/signup.ts.
const SIGNUP_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSf0KXfOhXVJSoXGkVRCKtYIvPYUoigJJEb0CTLXrQ4wylQshQ/viewform";

const esc = (s: unknown) =>
  String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function parentEmail(r: Record<string, unknown>, lang: string) {
  const isCamp = Boolean(r.camper_name);
  if (lang === "zh") {
    return isCamp
      ? {
          subject: `已将 ${r.camper_name} 加入 Spark Kids 营地名单`,
          html: `
        <p>${esc(r.parent_name)} 您好，</p>
        <p>我们已将 <strong>${esc(r.camper_name)}</strong>（${Number(r.camper_age)} 岁）加入 Spark Kids 营地名单。</p>
        <p>冬令营时间是 12 月 29 日至 31 日，上午 9:00 至中午 12:00，招收 8 至 12 岁的孩子。三天共 60 美元，单日 20 美元。</p>
        <p>每天 9:00 请把孩子送到网球地点 Beckendorff Junior High, 8200 S Fry Rd, Katy, TX 77494。如有变动，我们会发邮件通知您。10:15 开始上课，中午 12:00 接孩子，都在 Enrichminds, 26717 Westheimer Parkway, Suite 403, Katy, TX 77494。请填写<a href="${SIGNUP_URL}">报名表</a>完成报名。如有问题，请直接回复此邮件。</p>
        <p>Spark Kids</p>
      `,
        }
      : {
          subject: "Spark Kids 已收到您的留言",
          html: `
        <p>${esc(r.parent_name)} 您好，</p>
        <p>谢谢您联系我们。我们已收到您的留言，会尽快用邮件回复。</p>
        <p>Spark Kids</p>
      `,
        };
  }
  return isCamp
    ? {
        subject: `${r.camper_name} is on the Spark Kids camp list`,
        html: `
      <p>Hi ${esc(r.parent_name)},</p>
      <p>We've added <strong>${esc(r.camper_name)}</strong> (age ${Number(r.camper_age)}) to the Spark Kids camp list.</p>
      <p>Winter camp is December 29 to 31, 9:00 AM to noon, for ages 8 to 12. It costs $60 for all three days or $20 for one day.</p>
      <p>Drop off at 9:00 for tennis at Beckendorff Junior High, 8200 S Fry Rd, Katy, TX 77494. We'll email you if this changes. Classes start at 10:15 and pickup is at noon, both at Enrichminds, 26717 Westheimer Parkway, Suite 403, Katy, TX 77494. To sign up, please fill out our <a href="${SIGNUP_URL}">registration form</a>. Questions? Just reply to this email.</p>
      <p>Spark Kids</p>
    `,
      }
    : {
        subject: "Spark Kids got your message",
        html: `
      <p>Hi ${esc(r.parent_name)},</p>
      <p>Thanks for writing to us. We got your message and will reply by email soon.</p>
      <p>Spark Kids</p>
    `,
      };
}

Deno.serve(async (req) => {
  try {
    const payload = await req.json();
    const r = payload.record;
    if (!r || !r.parent_email) {
      return new Response(JSON.stringify({ error: "no record" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const lang = r.lang === "zh" ? "zh" : "en";
    const results: Record<string, string> = {};

    // 1. Alert the camp inbox.
    if (notifyEmails.length === 0) {
      results.alert = "NOTIFY_EMAIL not set";
    } else {
      const { error } = await resend.emails.send({
        from: FROM,
        to: notifyEmails,
        replyTo: String(r.parent_email),
        subject: r.camper_name
          ? `New camp signup: ${r.camper_name}`
          : `New message (${r.topic}) from ${r.parent_name}`,
        html: `
          <h2>${r.camper_name ? "New camp signup" : `New message: ${esc(r.topic)}`}</h2>
          <p><strong>Name:</strong> ${esc(r.parent_name)}</p>
          <p><strong>Email:</strong> ${esc(r.parent_email)}</p>
          <p><strong>Phone:</strong> ${esc(r.parent_phone ?? "—")}</p>
          ${r.camper_name ? `<p><strong>Camper:</strong> ${esc(r.camper_name)} (age ${esc(r.camper_age)})</p>` : ""}
          <p><strong>Notes:</strong> ${esc(r.notes ?? "—")}</p>
          <p><strong>Language:</strong> ${lang === "zh" ? "中文 (Chinese)" : "English"}</p>
        `,
      });
      results.alert = error ? `error: ${error.message}` : "sent";
    }

    // 2. Confirm to the parent, in their language.
    const confirmation = parentEmail(r as Record<string, unknown>, lang);
    const { error: parentError } = await resend.emails.send({
      from: FROM,
      to: [String(r.parent_email)],
      // sparkkids.org can't receive mail, so replies go to the camp inbox.
      replyTo: notifyEmails.length > 0 ? notifyEmails : undefined,
      subject: confirmation.subject,
      html: confirmation.html,
    });
    results.parent = parentError ? `error: ${parentError.message}` : "sent";

    // 3. Append to Google Sheets (best effort, never blocks email).
    if (sheetUrl) {
      try {
        const sheetRes = await fetch(sheetUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ record: r }),
        });
        results.sheet = sheetRes.ok ? "ok" : `http ${sheetRes.status}`;
      } catch (e) {
        results.sheet = `error: ${String(e)}`;
      }
    }

    return new Response(JSON.stringify({ ok: true, results }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: String(err) }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
