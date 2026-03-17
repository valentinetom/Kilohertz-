const nodemailer = require('nodemailer');

async function sendWithResend({ name, email, phone, service, subject, message }) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: process.env.FROM_EMAIL,
      to: [process.env.CONTACT_RECEIVER],
      reply_to: email,
      subject: `Kilohertz website enquiry: ${subject}`,
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#101613">
          <h2>Kilohertz Website Enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
          <p><strong>Service:</strong> ${service || 'Not specified'}</p>
          <p><strong>Subject:</strong> ${subject}</p>
          <p><strong>Message:</strong></p>
          <p>${String(message).replace(/\n/g, '<br>')}</p>
        </div>
      `
    })
  });

  if (!response.ok) {
    const data = await response.text();
    throw new Error(`Resend failed: ${data}`);
  }
}

async function sendWithSMTP({ name, email, phone, service, subject, message }) {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || 'false') === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  await transporter.sendMail({
    from: process.env.FROM_EMAIL || process.env.SMTP_USER,
    to: process.env.CONTACT_RECEIVER,
    replyTo: `${name} <${email}>`,
    subject: `Kilohertz website enquiry: ${subject}`,
    text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nService: ${service || 'Not specified'}\nSubject: ${subject}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#101613">
        <h2>Kilohertz Website Enquiry</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Service:</strong> ${service || 'Not specified'}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${String(message).replace(/\n/g, '<br>')}</p>
      </div>
    `
  });
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed.' });
  }

  try {
    const { name, email, phone, service, subject, message } = req.body || {};

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'Please fill in your name, email, subject, and message.' });
    }

    const payload = { name, email, phone, service, subject, message };

    if (process.env.RESEND_API_KEY && process.env.FROM_EMAIL && process.env.CONTACT_RECEIVER) {
      await sendWithResend(payload);
    } else if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.CONTACT_RECEIVER) {
      await sendWithSMTP(payload);
    } else {
      return res.status(500).json({
        message: 'Email backend is not configured yet. Add RESEND_API_KEY or SMTP variables in Vercel.'
      });
    }

    const whatsappUrl = `https://wa.me/2348102976121?text=${encodeURIComponent(`Hello Kilohertz Audio, my name is ${name}. I just submitted an enquiry on the website about: ${subject}`)}`;

    return res.status(200).json({
      message: 'Thanks for reaching out. Your message has been sent successfully.',
      whatsappUrl
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: 'Message could not be sent right now. Please try again or continue on WhatsApp.'
    });
  }
};
