# Free OTP Setup Guide for Grocify

This guide explains how to set up FREE OTP verification for your Grocify app.

---

## Email OTP (Choose One)

### Option 1: SendGrid (Recommended - 100 FREE emails/day)

1. Go to [sendgrid.com](https://sendgrid.com)
2. Create a free account
3. Go to **Settings > API Keys**
4. Create a new API key with "Mail Send" permission
5. Add to Vercel environment variables:

\`\`\`
EMAIL_PROVIDER=sendgrid
SENDGRID_API_KEY=SG.xxxxxxxxxxxx
FROM_EMAIL=noreply@yourdomain.com
OWNER_EMAIL=your-email@gmail.com
\`\`\`

### Option 2: Resend (100 FREE emails/day)

1. Go to [resend.com](https://resend.com)
2. Create a free account
3. **Important:** Verify your domain at resend.com/domains
4. Get API key from dashboard
5. Add to Vercel environment variables:

\`\`\`
EMAIL_PROVIDER=resend
RESEND_API_KEY=re_xxxxxxxxxxxx
FROM_EMAIL=noreply@your-verified-domain.com
OWNER_EMAIL=your-email@gmail.com
\`\`\`

---

## SMS OTP (Choose One)

### Option 1: Fast2SMS (FREE - For Indian Numbers)

Best for Indian phone numbers. Completely FREE.

1. Go to [fast2sms.com](https://www.fast2sms.com)
2. Create a free account
3. Verify your mobile number
4. Get API key from dashboard
5. Add to Vercel environment variables:

\`\`\`
SMS_PROVIDER=fast2sms
FAST2SMS_API_KEY=your-api-key-here
\`\`\`

**Note:** Fast2SMS only works with Indian phone numbers (+91)

### Option 2: Textbelt (1 FREE SMS/day - Any Country)

Good for testing. No signup required.

1. No signup needed for free tier
2. Add to Vercel environment variables:

\`\`\`
SMS_PROVIDER=textbelt
\`\`\`

**Note:** Free tier allows only 1 SMS per day. Good for testing only.

### Option 3: Textbelt Paid ($0.02/SMS)

For production use with international numbers.

1. Go to [textbelt.com](https://textbelt.com)
2. Purchase API key
3. Add to Vercel environment variables:

\`\`\`
SMS_PROVIDER=textbelt
TEXTBELT_KEY=your-purchased-key
\`\`\`

---

## Quick Setup Summary

### For Indian Users (Recommended)

\`\`\`
# Email (SendGrid - FREE)
EMAIL_PROVIDER=sendgrid
SENDGRID_API_KEY=your-key
FROM_EMAIL=noreply@yourdomain.com
OWNER_EMAIL=your-email@gmail.com

# SMS (Fast2SMS - FREE)
SMS_PROVIDER=fast2sms
FAST2SMS_API_KEY=your-key
\`\`\`

### For Testing Only

\`\`\`
# Email (SendGrid - FREE)
EMAIL_PROVIDER=sendgrid
SENDGRID_API_KEY=your-key
FROM_EMAIL=noreply@yourdomain.com
OWNER_EMAIL=your-email@gmail.com

# SMS (Textbelt - 1 FREE/day)
SMS_PROVIDER=textbelt
\`\`\`

---

## How to Add Environment Variables to Vercel

1. Go to your Vercel project dashboard
2. Click **Settings** > **Environment Variables**
3. Add each variable:
   - Key: `EMAIL_PROVIDER`
   - Value: `sendgrid`
4. Click **Save**
5. Repeat for all variables
6. **Redeploy** your project

---

## Testing OTP

After setup:

1. Go to `/signup` page
2. Enter your details
3. Choose Email or Phone verification
4. Click "Send Verification Code"
5. Check your email/phone for the 6-digit code
6. Enter the code to complete signup

---

## Troubleshooting

### Email not received?
- Check spam/junk folder
- Verify FROM_EMAIL is from a verified domain
- Check Vercel logs for errors

### SMS not received?
- For Fast2SMS: Only works with Indian numbers
- For Textbelt free: Only 1 SMS per day limit
- Check phone number format (include country code)

### Still having issues?
- Check Vercel function logs for detailed errors
- Verify API keys are correct
- Make sure environment variables are saved and project is redeployed
