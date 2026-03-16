# Kilohertz Audio Limited Website

Modern, premium-looking multi-page website prepared for deployment on Vercel.

## Included
- Responsive static website
- Gallery page
- FAQ page with accordion interactions
- Vercel serverless contact form API
- Nodemailer email delivery
- Direct WhatsApp contact links

## Deploy to Vercel
1. Upload this project to GitHub.
2. Import the repository into Vercel.
3. Add these Environment Variables in Vercel:
   - `SMTP_HOST`
   - `SMTP_PORT`
   - `SMTP_SECURE`
   - `SMTP_USER`
   - `SMTP_PASS`
   - `FROM_EMAIL`
   - `CONTACT_RECEIVER`
4. Deploy.

## Contact form backend
The website sends contact form submissions to:

`/api/contact`

That API route uses Nodemailer to forward enquiries to your configured inbox.

## Notes
- WhatsApp links are already wired into the site.
- For Gmail SMTP, use an App Password instead of your normal password.
