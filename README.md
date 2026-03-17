# Kilohertz Audio Limited Website

Modern multi-page website for Kilohertz Audio Limited.

## What is included
- Homepage, About, Mission & Vision, Services, Gallery, FAQs, Contact
- Updated WhatsApp-green premium styling
- Gallery images included locally in `/assets`
- Vercel-ready contact backend in `/api/contact`
- WhatsApp fallback if email sending fails

## Recommended deployment setup
### Easiest option: Resend
Add these environment variables in Vercel:
- `RESEND_API_KEY`
- `FROM_EMAIL`
- `CONTACT_RECEIVER`

### Alternative option: SMTP
Add these instead:
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_SECURE`
- `SMTP_USER`
- `SMTP_PASS`
- `FROM_EMAIL`
- `CONTACT_RECEIVER`

## Important note about images
All image paths are absolute (`/assets/...`) so they should load properly after deployment as long as the project root is uploaded correctly.
