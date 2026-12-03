import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

interface ContactPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  company: string;
}

function validatePayload(data: ContactPayload): string[] {
  const errors: string[] = [];

  if (!data.name?.trim()) errors.push('Name is required');
  if (!data.email?.trim()) errors.push('Email is required');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('Invalid email address');
  if (!data.phone?.trim()) errors.push('Phone number is required');
  else if (!/^\+?[\d\s\-()]+$/.test(data.phone)) errors.push('Invalid phone number');
  if (!data.company?.trim()) errors.push('Company name is required');
  if (!data.subject?.trim()) errors.push('Subject is required');
  if (!data.message?.trim()) errors.push('Message is required');
  else if (data.message.trim().length < 10) errors.push('Message must be at least 10 characters');

  return errors;
}

const SUBJECT_LABELS: Record<string, string> = {
  'web-development': 'Web Development',
  'mobile-app': 'Mobile App Development',
  'ai-development': 'AI Development',
  'design': 'Design Services',
  'hire-developers': 'Hire Developers',
  'general': 'General Inquiry',
};

export async function POST(req: NextRequest) {
  let body: ContactPayload;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ success: false, message: 'Invalid request body' }, { status: 400 });
  }

  const errors = validatePayload(body);
  if (errors.length > 0) {
    return NextResponse.json({ success: false, message: errors[0], errors }, { status: 422 });
  }

  const { name, email, phone, subject, message, company } = body;
  const subjectLabel = SUBJECT_LABELS[subject] ?? subject;

  
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
 

  const companyMailOptions = {
    from: `"Kodion Contact Form" <${process.env.EMAIL_USER}>`,
    to:  (process.env.COMPANY_TEAM_EMAILS ?? "").split(",").map(email => email.trim()),
    subject: `New Inquiry: ${subjectLabel} from ${name}`,
    html: `
    <div style="margin:0; padding:0; background:#f9fafb; font-family:Inter, Arial, sans-serif;">

      <div style="max-width:620px; margin:40px auto; background:#ffffff; border-radius:10px; overflow:hidden; border:1px solid #e5e7eb;">
        
        <div style="padding:24px;">
          <h2 style="margin:0; font-size:18px; color:#111827;">
            New Contact Submission
          </h2>
          <p style="margin:6px 0 0; font-size:13px; color:#6b7280;">
            Website inquiry received
          </p>
        </div>

    
        <div style="height:4px; background:#F97316;"></div>

        <div style="padding:24px;">

       
          <table style="width:100%; font-size:14px; border-collapse:collapse;">
            <tr>
              <td style="color:#6b7280; padding:8px 0; width:120px;">Name</td>
              <td style="color:#111827; font-weight:500;">${name}</td>
            </tr>
            <tr>
              <td style="color:#6b7280; padding:8px 0;">Email</td>
              <td>
                <a href="mailto:${email}" style="color:#F97316; text-decoration:none;">
                  ${email}
                </a>
              </td>
            </tr>
            <tr>
              <td style="color:#6b7280; padding:8px 0;">Phone</td>
              <td style="color:#111827;">${phone}</td>
            </tr>
            <tr>
              <td style="color:#6b7280; padding:8px 0;">Company</td>
              <td style="color:#111827;">${company}</td>
            </tr>
            <tr>
              <td style="color:#6b7280; padding:8px 0;">Subject</td>
              <td style="color:#111827; font-weight:600;">
                ${subjectLabel}
              </td>
            </tr>
          </table>


          <div style="margin-top:20px;">
            <p style="margin:0 0 8px; font-size:13px; color:#6b7280;">Message</p>
            <div style="background:#f9fafb; border:1px solid #f1f5f9; padding:14px; border-radius:6px; font-size:14px; color:#374151; line-height:1.6; white-space:pre-wrap;">
              ${message}
            </div>
          </div>

          <p style="margin-top:20px; font-size:12px; color:#9ca3af;">
            Submitted on ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST
          </p>
        </div>

      </div>
    </div>
    `,
  };

  const autoReplyOptions = {
    from: `"Kodion Softwares" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'We received your message – Kodion Softwares',
    html: `
      <table width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb; padding:40px 0; font-family:Inter, Arial, sans-serif;">
    <tr>
      <td align="center">

        <!-- MAIN CONTAINER -->
        <table width="620" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:10px; overflow:hidden; border:1px solid #e5e7eb;">

          <!-- LOGO -->
          <tr>
            <td align="center" style="padding:24px 20px; border-bottom:1px solid #f1f5f9;">
              <img 
                src="https://www.kodionsoftwares.com/kodion-logo.png"
                alt="Kodion Softwares logo"
                width="160"
                style="display:block; margin:0 auto; height:auto;"
              />
            </td>
          </tr>

          <!-- BRAND LINE -->
          <tr>
            <td style="height:4px; background:#F97316;"></td>
          </tr>

          <!-- CONTENT -->
          <tr>
            <td style="padding:28px 24px;">

              <!-- GREETING -->
              <p style="margin:0 0 12px; font-size:15px; color:#111827;">
                Hi <strong>${name}</strong>,
              </p>

              <!-- TEXT -->
              <p style="margin:0 0 16px; font-size:14px; color:#4b5563; line-height:1.7;">
                Thank you for reaching out. We’ve received your message and our team will review it carefully.
              </p>

              <p style="margin:0 0 24px; font-size:14px; color:#4b5563;">
                You can expect a response within <strong>1 business day</strong>.
              </p>

              <!-- SUMMARY BOX -->
              <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #f1f5f9; border-radius:8px; padding:16px; background:#fafafa;">
                <tr>
                  <td style="padding:16px;">

                    <p style="margin:0 0 8px; font-size:13px; color:#6b7280;">Subject</p>
                    <p style="margin:0 0 12px; font-weight:600; color:#111827;">
                      ${subjectLabel}
                    </p>

                    <p style="margin:0 0 8px; font-size:13px; color:#6b7280;">Message</p>
                    <div style="font-size:14px; color:#374151; line-height:1.6; white-space:pre-wrap;">
                      ${message}
                    </div>

                  </td>
                </tr>
              </table>

              <!-- CTA BUTTON -->
              <table cellpadding="0" cellspacing="0" style="margin-top:28px;">
                <tr>
                  <td>
                    <a href="https://www.kodionsoftwares.com/"
                      style="display:inline-block; padding:12px 18px; background:#F97316; color:#ffffff; text-decoration:none; border-radius:6px; font-size:14px; font-weight:500;">
                      Visit Our Website
                    </a>
                  </td>
                </tr>
              </table>

              <!-- FOOTER -->
              <p style="margin-top:30px; font-size:13px; color:#6b7280;">
                — Kodion Team
              </p>

            </td>
          </tr>

        </table>

      </td>
    </tr>
  </table>
    `,
  };

  try {
    await Promise.all([
      transporter.sendMail(companyMailOptions),
      transporter.sendMail(autoReplyOptions),
    ]);

    return NextResponse.json({ success: true, message: 'Message sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Nodemailer error:', error);
    return NextResponse.json({ success: false, message: 'Failed to send email. Please try again later.' }, { status: 500 });
  }
}

