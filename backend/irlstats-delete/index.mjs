// AWS Lambda (Node.js 20+) behind a Function URL. Receives IRL Stats account-deletion requests from
// blundell-labs.com/stats-irl-delete (the web deletion page Google Play requires) and sends them through Resend:
//   1. a notification to Jack, with the requester's address as reply-to;
//   2. a confirmation to the requester, asking them to reply to confirm. Their reply goes to Jack, which
//      proves they own the address before the account is deleted.
// It is its own function with its own Function URL, so deploying it can never break the contact or
// giveaway forms (backend/contact-form, backend/giveaway-form).
//
// Environment variables:
//   RESEND_API_KEY   Required. Lives only in the Lambda; never ship it to the browser.
//   FROM_EMAIL       Optional. Defaults to "IRL Stats <noreply@blundell-labs.com>" (Resend-verified domain)
//   TO_EMAIL         Optional. Defaults to jackjblundell@gmail.com
//
// CORS (allowed origins, POST, content-type) is configured on the Function URL, not in this code.

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = 'IRL Stats <noreply@blundell-labs.com>';
const DEFAULT_TO_EMAIL = 'jackjblundell@gmail.com';
const SITE_URL = 'https://blundell-labs.com';
const LOGO_URL = `${SITE_URL}/img/irlstats/irl-stats-icon.png`;
const PRIVACY_URL = `${SITE_URL}/stats-irl-privacy-policy`;

// Rejects characters that could break out of the mailto: links and HTML attributes below
const EMAIL_PATTERN = /^[^\s@<>"'()]+@[^\s@<>"'()]+\.[^\s@<>"'()]+$/;
const MAX_EMAIL_LENGTH = 200;

const COLORS = {
  heading: '#141216',
  text: '#3A3540',
  muted: '#6F6874',
  border: '#E6E1E8',
  panel: '#F7F5F8',
  strength: '#E8A7B3',
  cardio: '#8DD6B4',
  focus: '#AE97E8',
};
const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const json = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
});

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/* ---------- Email templates (table layout + inline styles for email client support) ---------- */

const statBars = `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
  <td style="width:36px;height:5px;background:${COLORS.strength};border-radius:3px;font-size:0;line-height:0;">&nbsp;</td><td style="width:6px;font-size:0;">&nbsp;</td>
  <td style="width:36px;height:5px;background:${COLORS.cardio};border-radius:3px;font-size:0;line-height:0;">&nbsp;</td><td style="width:6px;font-size:0;">&nbsp;</td>
  <td style="width:36px;height:5px;background:${COLORS.focus};border-radius:3px;font-size:0;line-height:0;">&nbsp;</td>
</tr></table>`;

function emailLayout({ preheader, content, footerNote }) {
  return `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>IRL Stats</title>
</head>
<body style="margin:0;padding:0;background:#FFFFFF;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFFFFF;">
  <tr>
    <td align="center" style="padding:40px 16px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#FFFFFF;border:1px solid ${COLORS.border};border-radius:14px;">
        <tr>
          <td style="padding:32px 40px 0;">
            <img src="${LOGO_URL}" width="56" height="56" alt="IRL Stats" style="display:block;width:56px;height:56px;border:0;border-radius:13px;">
            <div style="height:16px;line-height:16px;font-size:0;">&nbsp;</div>
            ${statBars}
          </td>
        </tr>
        <tr>
          <td style="padding:24px 40px 40px;font-family:${FONT};font-size:15px;line-height:1.65;color:${COLORS.text};">
            ${content}
          </td>
        </tr>
      </table>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
        <tr>
          <td style="padding:24px 40px 0;font-family:${FONT};font-size:12px;line-height:1.6;color:${COLORS.muted};text-align:center;">
            IRL Stats by Blundell Technologies &middot; <a href="${PRIVACY_URL}" style="color:${COLORS.muted};">Privacy policy</a>
            ${footerNote ? `<br>${footerNote}` : ''}
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
</body>
</html>`;
}

const heading = (text) =>
  `<h1 style="margin:0 0 12px;font-size:24px;line-height:1.25;font-weight:800;color:${COLORS.heading};">${text}</h1>`;

function requestEmail(email, receivedAt) {
  const safeEmail = escapeHtml(email);
  const replySubject = encodeURIComponent('Confirm your IRL Stats account deletion');
  const content = `${heading('Account deletion request')}
<p style="margin:0 0 20px;color:${COLORS.muted};">Sent from blundell-labs.com/stats-irl-delete at ${escapeHtml(receivedAt)}</p>
<div style="padding:16px 18px;background:${COLORS.panel};border-left:3px solid ${COLORS.strength};border-radius:8px;font-size:16px;font-weight:600;color:${COLORS.heading};">
  <a href="mailto:${safeEmail}" style="color:${COLORS.heading};">${safeEmail}</a>
</div>
<p style="margin:24px 0 8px;font-weight:700;color:${COLORS.heading};">Before deleting</p>
<p style="margin:0;">They've been sent a confirmation asking them to reply. Wait for that reply (it proves they own the address), then delete the account in the Firebase console: the Authentication user, plus <code>users/{uid}</code> and its <code>logs</code> in Firestore.</p>`;

  return {
    subject: `IRL Stats deletion request: ${email}`,
    html: emailLayout({ preheader: `${email} asked for their IRL Stats account to be deleted`, content }),
    text: `IRL Stats account deletion request

Email: ${email}
Received: ${receivedAt}

They've been sent a confirmation asking them to reply. Wait for that reply (it proves they own the address), then delete the account in the Firebase console: the Authentication user, plus users/{uid} and its logs in Firestore.`,
  };
}

// Fixed content only (never echoes anything but the address), so the form can't be used to send arbitrary content
function confirmationEmail() {
  const content = `${heading('Confirm your account deletion')}
<p style="margin:0 0 16px;">We received a request to delete the IRL Stats account for this email address.</p>
<p style="margin:0 0 16px;"><strong style="color:${COLORS.heading};">To confirm, just reply to this email.</strong> Once you do, we'll permanently delete your account, levels and progress, workout history, and saved times and places within 30 days, and let you know when it's done.</p>
<p style="margin:0 0 16px;">If you didn't ask for this, you can ignore this email. Nothing will be deleted without your reply.</p>
<p style="margin:24px 0 0;padding-top:20px;border-top:1px solid ${COLORS.border};color:${COLORS.muted};font-size:14px;">Still have the app? You can delete your account instantly yourself: tap your name, then <strong>Delete account</strong>.</p>`;

  return {
    subject: 'Confirm your IRL Stats account deletion',
    html: emailLayout({
      preheader: 'Reply to this email to confirm. Nothing is deleted without your reply.',
      content,
      footerNote: 'You received this because someone requested deletion of an IRL Stats account for this address.',
    }),
    text: `We received a request to delete the IRL Stats account for this email address.

To confirm, just reply to this email. Once you do, we'll permanently delete your account, levels and progress, workout history, and saved times and places within 30 days, and let you know when it's done.

If you didn't ask for this, you can ignore this email. Nothing will be deleted without your reply.

Still have the app? You can delete your account instantly yourself: tap your name, then Delete account.

IRL Stats by Blundell Technologies
${PRIVACY_URL}`,
  };
}

/* ---------- Handler ---------- */

async function sendEmail(payload) {
  const response = await fetch(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`Resend responded ${response.status}: ${await response.text()}`);
  }
}

export const handler = async (event) => {
  if (event.requestContext?.http?.method !== 'POST') {
    return json(405, { error: 'Method not allowed' });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('IRL Stats deletion form is missing RESEND_API_KEY');
    return json(500, { error: 'Form is not configured' });
  }
  const fromEmail = process.env.FROM_EMAIL || DEFAULT_FROM_EMAIL;
  const toEmail = process.env.TO_EMAIL || DEFAULT_TO_EMAIL;

  let data;
  try {
    const raw = event.isBase64Encoded
      ? Buffer.from(event.body ?? '', 'base64').toString('utf8')
      : event.body ?? '';
    data = JSON.parse(raw);
  } catch {
    return json(400, { error: 'Invalid request' });
  }

  // Bots fill in the hidden "website" field; report success so they don't retry
  if (typeof data.website === 'string' && data.website.trim() !== '') {
    return json(200, { ok: true });
  }

  const email = typeof data.email === 'string' ? data.email.trim() : '';
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return json(400, { error: 'Please enter a valid email address' });
  }

  const receivedAt = new Date().toLocaleString('en-GB', { timeZone: 'Europe/London', dateStyle: 'long', timeStyle: 'short' });

  try {
    await sendEmail({ from: fromEmail, to: [toEmail], reply_to: email, ...requestEmail(email, receivedAt) });
  } catch (error) {
    console.error('Failed to send deletion request notification', error);
    return json(502, { error: 'Could not send your request' });
  }

  try {
    await sendEmail({ from: fromEmail, to: [email], reply_to: toEmail, ...confirmationEmail() });
  } catch (error) {
    // The request already reached Jack, who can follow up by hand, so this shouldn't fail the request
    console.error('Failed to send deletion confirmation', error);
  }

  return json(200, { ok: true });
};
