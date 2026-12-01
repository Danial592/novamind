import nodemailer from 'nodemailer';

const recipient = process.env.NOTIFICATION_EMAIL || 'novamindsmc@gmail.com';

export const sendFormNotification = async ({ subject, fields, replyTo }) => {
  const user = process.env.SMTP_USER;
  const appPassword = process.env.SMTP_APP_PASSWORD?.replace(/\s+/g, '');

  if (!user || !appPassword) {
    console.warn('Email notification skipped: set SMTP_USER and SMTP_APP_PASSWORD in backend/.env.');
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: (process.env.SMTP_SECURE || 'true').toLowerCase() === 'true',
      auth: { user, pass: appPassword },
    });

    const text = fields.map(([label, value]) => `${label}: ${value || '(not provided)'}`).join('\n');
    await transporter.sendMail({
      from: `NovaMind Website <${user}>`,
      to: recipient,
      replyTo: replyTo || undefined,
      subject,
      text,
    });
    return true;
  } catch (error) {
    console.error('Email notification failed:', error.message);
    return false;
  }
};
