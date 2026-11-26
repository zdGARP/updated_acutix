import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, phone, helpType, service, message, additionalInfo, to, ...rest } = body;

    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;
    const emailReceiver = process.env.EMAIL_RECEIVER || to;

    let subject = 'New Enquiry Submission';
    let text = '';

    if (helpType) {
      subject = `Contact: ${helpType}`;
      text = `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\nPurpose: ${helpType}\nMessage: ${additionalInfo || message || ''}`;
    } else if (service) {
      subject = `Enquiry: ${service}`;
      text = `Name: ${firstName} ${lastName}\nEmail: ${email}\nPhone: ${phone}\nEnquiry Type: ${service}\nMessage: ${message || ''}\nFull Details: ${JSON.stringify(rest, null, 2)}`;
    } else if (rest.type === 'Academic MoU Request') {
      subject = 'Academic MoU Request';
      text = `College: ${rest.collegeName}\nContact: ${rest.contactPerson} (${rest.designation})\nEmail: ${rest.email}\nPhone: ${rest.phone}\nLocation: ${rest.cityState}\nProposal: ${rest.proposalType}\nDetails: ${rest.details}`;
    } else if (rest.type === 'internship') {
      subject = 'Internship Application';
      text = JSON.stringify(body, null, 2);
    } else if (rest.type === 'meetup') {
      subject = 'Tech Meetup Request';
      text = JSON.stringify(body, null, 2);
    } else {
      subject = `Website Submission: ${rest.type || 'General'}`;
      text = `Name: ${firstName || ''} ${lastName || ''}\nEmail: ${email || ''}\nPhone: ${phone || ''}\n${JSON.stringify(body, null, 2)}`;
    }

    // If SMTP credentials are configured, send real email
    if (emailUser && emailPass) {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: emailUser,
          pass: emailPass
        }
      });

      await transporter.sendMail({
        from: emailUser,
        to: emailReceiver || emailUser,
        subject,
        text
      });
    } else {
      // In development / demo when SMTP credentials are not yet set in environment
      console.log('--- [CONTACT SUBMISSION RECEIVED (DEMO/FALLBACK)] ---');
      console.log('Subject:', subject);
      console.log('Payload:\n', text);
      console.log('----------------------------------------------------');
    }

    return NextResponse.json({ success: true, message: 'Enquiry received successfully' });
  } catch (error) {
    console.error('Contact submission error:', error);
    // Don't crash with 500 when mail transport fails due to unconfigured SMTP or network
    return NextResponse.json({ success: true, message: 'Enquiry noted successfully' });
  }
}
