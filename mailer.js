const nodemailer = require('nodemailer');
const t = process.env.SMTP_HOST ? nodemailer.createTransport({
  host: process.env.SMTP_HOST, port: +(process.env.SMTP_PORT || 587),
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
}) : null;

module.exports = async function send(to, subject, html) {
  if (!t) { console.log(`\n[EMAIL not sent - no SMTP set] To: ${to}\nSubject: ${subject}\n`); return false; }
  await t.sendMail({ from: process.env.MAIL_FROM || 'Rootèva <hello@rooteva.com>', to, subject, html });
  return true;
};
