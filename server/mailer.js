import nodemailer from 'nodemailer';

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export async function sendApplicationNotification(application, resumeBuffer) {
  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  const ownerEmail = process.env.OWNER_EMAIL || gmailUser;

  if (!gmailUser || !gmailAppPassword || gmailUser.includes('your-sender-gmail')) {
    console.warn('[Mailer] GMAIL_USER or GMAIL_APP_PASSWORD not configured. Skipping Gmail notification.');
    return { sent: false, reason: 'SMTP not configured' };
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailAppPassword.replace(/\s+/g, ''),
      },
    });

    const baseUrl = (process.env.APP_BASE_URL || 'http://localhost:5173').replace(/\/$/, '');
    const adminUrl = `${baseUrl}/admin`;
    const submittedFormatted = new Date(application.createdAt).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    });

    const htmlBody = `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; background:#F3F4F6; padding:24px; color:#111827;">
        <div style="max-width:640px; margin:0 auto; background:#FFFFFF; border:1px solid #D1D5DB; border-radius:12px; overflow:hidden;">
          <div style="background:#111827; padding:20px 24px; border-bottom:3px solid #B91C1C;">
            <div style="font-size:11px; letter-spacing:2px; text-transform:uppercase; color:#FCA5A5; font-weight:700;">
              JD Group India • Careers Portal
            </div>
            <h1 style="margin:6px 0 0; font-size:20px; color:#FFFFFF;">
              New Job Application Received
            </h1>
          </div>
          <div style="padding:24px;">
            <p style="margin:0 0 16px; font-size:14px; color:#4B5563;">
              A new candidate has applied for <strong style="color:#111827;">${escapeHtml(application.role)}</strong>
              at <strong style="color:#B91C1C;">${escapeHtml(application.company)}</strong>.
            </p>
            <table style="width:100%; border-collapse:collapse; font-size:13px;">
              <tr>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#4B5563; width:160px;">Full Name</td>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; font-weight:600; color:#111827;">${escapeHtml(application.fullName)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#4B5563;">Email</td>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#111827;">${escapeHtml(application.email)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#4B5563;">Phone / WhatsApp</td>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#111827;">${escapeHtml(application.phone)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#4B5563;">Company</td>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; font-weight:600; color:#B91C1C;">${escapeHtml(application.company)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#4B5563;">Role</td>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; font-weight:600; color:#111827;">${escapeHtml(application.role)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#4B5563;">Experience</td>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#111827;">${escapeHtml(application.experience || 'Not specified')}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#4B5563;">Current City</td>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#111827;">${escapeHtml(application.city || 'Not specified')}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#4B5563;">Submitted At</td>
                <td style="padding:8px 0; border-bottom:1px solid #E5E7EB; color:#111827;">${escapeHtml(submittedFormatted)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0; color:#4B5563; vertical-align:top;">Cover Note</td>
                <td style="padding:8px 0; color:#111827;">${escapeHtml(application.coverNote || 'No cover message provided.')}</td>
              </tr>
            </table>
            <div style="margin-top:24px;">
              <a href="${adminUrl}" style="display:inline-block; background:#B91C1C; color:#FFFFFF; text-decoration:none; padding:10px 18px; border-radius:8px; font-weight:600; font-size:13px;">
                Review Application in Admin Portal →
              </a>
            </div>
          </div>
          <div style="background:#F9FAFB; padding:14px 24px; font-size:11px; color:#6B7280; border-top:1px solid #E5E7EB;">
            Resume attached directly: <strong>${escapeHtml(application.resumeOriginalName)}</strong>
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"JD Group Careers" <${gmailUser}>`,
      to: ownerEmail,
      replyTo: application.email,
      subject: `New Job Application: ${application.role} – ${application.company} (${application.fullName})`,
      html: htmlBody,
      attachments: resumeBuffer
        ? [
            {
              filename: application.resumeOriginalName,
              content: resumeBuffer,
              contentType: application.resumeMime,
            },
          ]
        : [],
    });

    return { sent: true };
  } catch (error) {
    console.error('[Mailer] Failed to send Gmail notification:', error?.message || error);
    return { sent: false, reason: error?.message || 'SMTP error' };
  }
}
