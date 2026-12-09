import nodemailer from 'nodemailer';
import { profile } from './data/profile.js';

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, SEND_AUTO_REPLY } = process.env;

export const mailConfigured = Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS);

const port = Number(SMTP_PORT) || 465;
const transporter = mailConfigured
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465, // 465 = SSL, 587 = STARTTLS
      auth: { user: SMTP_USER, pass: SMTP_PASS }
    })
  : null;

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Checks the SMTP login once at startup so a bad password shows up in the console immediately.
export async function verifyMailer() {
  if (!mailConfigured) {
    console.warn('⚠  Email is NOT configured: contact messages will not be emailed. Copy server/.env.example to server/.env and fill it in.');
    return;
  }
  try {
    await transporter.verify();
    console.log(`✉  Email ready: messages will be sent to ${CONTACT_TO || profile.email}`);
  } catch (err) {
    console.error('✖  Email login failed:', err.message);
  }
}

export async function sendContactEmails({ name, email, subject, message }) {
  if (!mailConfigured) throw new Error('Email is not configured on the server');

  const to = CONTACT_TO || profile.email;
  const from = `"Portfolio Contact" <${SMTP_USER}>`;
  const title = subject || 'New message from your portfolio';

  // 1) Notification to the portfolio owner. Hitting "Reply" answers the visitor directly.
  await transporter.sendMail({
    from,
    to,
    replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
    subject: `Portfolio: ${title}`,
    text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject || '-'}\n\n${message}`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:560px">
        <h2 style="color:#4f46e5;margin:0 0 12px">New portfolio message</h2>
        <p><strong>Name:</strong> ${escape(name)}<br/>
           <strong>Email:</strong> <a href="mailto:${escape(email)}">${escape(email)}</a><br/>
           <strong>Subject:</strong> ${escape(subject || '-')}</p>
        <div style="padding:12px 16px;background:#f4f5fb;border-radius:8px;white-space:pre-wrap">${escape(message)}</div>
      </div>`
  });

  // 2) Optional confirmation to the visitor.
  if (SEND_AUTO_REPLY !== 'false') {
    await transporter
      .sendMail({
        from: `"${profile.name}" <${SMTP_USER}>`,
        to: email,
        replyTo: to,
        subject: 'Thanks for reaching out!',
        text: `Hi ${name},\n\nThanks for your message. I've received it and will get back to you soon.\n\n— ${profile.name}\n${profile.linkedin}`,
        html: `<div style="font-family:Arial,sans-serif;max-width:560px">
          <p>Hi ${escape(name)},</p>
          <p>Thanks for your message. I’ve received it and will get back to you soon.</p>
          <p>— ${escape(profile.name)}<br/><a href="${profile.linkedin}">LinkedIn</a> · <a href="${profile.github}">GitHub</a></p>
        </div>`
      })
      .catch((err) => console.warn('Auto-reply failed (owner email was still sent):', err.message));
  }
}
