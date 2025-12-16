# Email Setup - Quick Reference

## 3-Step Setup

### Step 1: Choose Provider
- **Resend** (Recommended) - Best for Next.js
- **SendGrid** - Enterprise option
- **SMTP** - Self-hosted option

### Step 2: Get API Key
| Provider | URL | Time |
|----------|-----|------|
| Resend | https://resend.com | 2 min |
| SendGrid | https://sendgrid.com | 5 min |
| SMTP | Your email provider | 10 min |

### Step 3: Add to Vercel
Go to Project Settings → Environment Variables → Add:

\`\`\`
OWNER_EMAIL=your-email@grocify.com
EMAIL_PROVIDER=resend
RESEND_API_KEY=re_xxxxxxxxxxxxx
FROM_EMAIL=noreply@grocify.com
\`\`\`

---

## Email Flow Diagram

\`\`\`
Customer Places Order
        ↓
Order API (/api/orders)
        ↓
Email Service (lib/email-service.ts)
        ↓
    ┌───┴───┐
    ↓       ↓
Customer  Owner
Email     Email
\`\`\`

---

## What Gets Emailed

### Customer Receives:
- Order confirmation
- Order details
- Tracking info
- Estimated delivery

### Owner Receives:
- New order notification
- Customer details
- Items ordered
- Total amount

---

## Test Email Sending

\`\`\`bash
# Add to checkout page to test
console.log("Order created, email should be sent to:", ownerEmail)
\`\`\`

---

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Email not sending | Check API key in Vercel env vars |
| Wrong email address | Update OWNER_EMAIL in env vars |
| Email looks broken | Check email template in lib/email-templates.ts |
| Rate limited | Wait 1 hour or upgrade email provider plan |

---

## Email Provider Comparison

| Feature | Resend | SendGrid | SMTP |
|---------|--------|----------|------|
| Setup Time | 2 min | 5 min | 10 min |
| Free Tier | 100/day | 100/day | Unlimited |
| Best For | Next.js | Enterprise | Self-hosted |
| Support | Excellent | Good | DIY |

**Recommendation**: Use **Resend** for fastest setup!
