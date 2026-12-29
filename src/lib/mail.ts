import nodemailer from 'nodemailer';

export type MailResult = 'sent' | 'failed' | 'not set up';

export async function sendMail(m: { to: string; subject: string; text: string; replyTo?: string }): Promise<MailResult> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, MAIL_FROM } = process.env;
  if (!SMTP_HOST || !m.to) return 'not set up';
  const port = Number(SMTP_PORT || 465);
  try {
    await nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465,
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASSWORD } : undefined,
      connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
    }).sendMail({ from: MAIL_FROM || SMTP_USER, ...m });
    return 'sent';
  } catch (e) {
    console.error('Enquiry email failed:', e instanceof Error ? e.message : e);
    return 'failed';
  }
}
