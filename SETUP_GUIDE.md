# Grocify E-Commerce Platform - Complete Setup Guide

## Project Overview

Grocify is a full-stack e-commerce platform for online grocery shopping with:

- User authentication (login/signup)
- Product catalog with search and filtering
- Shopping cart management
- Multi-step checkout process
- Order management with email notifications
- Admin dashboard
- About page with company information

---

## Features Added

### 1. About Page

- **Location**: `/about`
- **Features**:
  - Company mission and vision
  - Core values (Quality, Speed, Care)
  - Statistics (50K+ customers, 10K+ products, etc.)
  - Why choose Grocify section
  - Contact information
  - Professional design matching brand

### 2. Email Service Infrastructure

- **Location**: `lib/email-service.ts` and `lib/email-config.ts`
- **Supported Providers**:
  - Resend (recommended for Next.js)
  - SendGrid
  - Nodemailer (SMTP)
- **Features**:
  - Automatic order confirmation emails to customers
  - Owner notification emails for new orders
  - Professional HTML email templates
  - Error handling and logging

### 3. Backend Services

- **Location**: `lib/backend-services.ts`
- **Services**:
  - Product Service (filtering, searching)
  - Cart Service (calculations, management)
  - Order Service (validation, formatting)
  - User Service (validation, security)
  - Analytics Service (metrics, reporting)
  - Validation Service (input sanitization)

### 4. Constants & Configuration

- **Location**: `lib/constants.ts`
- **Includes**:
  - Product categories
  - Tax rates and delivery costs
  - Order statuses
  - Payment methods
  - API endpoints
  - Error and success messages

---

## Environment Variables Setup

### Step 1: Add Environment Variables to Vercel

Go to your Vercel project settings and add these variables:

\`\`\`
OWNER_EMAIL=your-email@grocify.com
EMAIL_PROVIDER=resend
RESEND_API_KEY=your-resend-api-key
FROM_EMAIL=noreply@grocify.com
\`\`\`

### Step 2: Choose Email Provider

#### Option A: Resend (Recommended)

1. Go to [resend.com](https://resend.com)
2. Sign up for free account
3. Create API key
4. Add `RESEND_API_KEY` to environment variables

#### Option B: SendGrid

1. Go to [sendgrid.com](https://sendgrid.com)
2. Create account
3. Generate API key
4. Add `SENDGRID_API_KEY` to environment variables
5. Change `EMAIL_PROVIDER=sendgrid`

#### Option C: SMTP (Nodemailer)

\`\`\`
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
EMAIL_PROVIDER=nodemailer
\`\`\`

---

## How Order Emails Work

### When an Order is Created:

1. **Customer places order** → Checkout page
2. **Order API processes** → `/api/orders`
3. **Email service sends**:
   - **Customer Email**: Order confirmation with details
   - **Owner Email**: New order notification
4. **Emails include**:
   - Order ID and date
   - Customer information
   - Itemized product list
   - Total price breakdown
   - Delivery address
   - Estimated delivery time

### Email Template Structure

\`\`\`
Order Confirmation Email
├── Header (Grocify branding)
├── Order Details
│ ├── Order ID
│ ├── Order Date
│ └── Status
├── Customer Information
│ ├── Name
│ ├── Email
│ ├── Phone
│ └── Address
├── Order Items
│ ├── Product Name
│ ├── Quantity
│ ├── Price
│ └── Subtotal
├── Price Breakdown
│ ├── Subtotal
│ ├── Tax (10%)
│ ├── Delivery ($5)
│ └── Total
└── Footer (Contact info, links)
\`\`\`

---

## File Structure

\`\`\`
grocify-ecommerce/
├── app/
│ ├── about/
│ │ └── page.tsx # About page
│ ├── api/
│ │ ├── orders/
│ │ │ └── route.ts # Order creation with email
│ │ ├── auth/
│ │ ├── products/
│ │ ├── cart/
│ │ └── payment/
│ ├── checkout/
│ ├── cart/
│ ├── products/
│ ├── login/
│ ├── signup/
│ ├── admin/
│ ├── layout.tsx
│ ├── page.tsx
│ └── globals.css
├── components/
│ ├── header.tsx # Navigation with About link
│ ├── footer.tsx
│ ├── product-grid.tsx
│ ├── product-card.tsx
│ ├── payment-form.tsx
│ └── ui/ # shadcn components
├── lib/
│ ├── email-service.ts # Email sending logic
│ ├── email-config.ts # Email configuration
│ ├── email-templates.ts # Email HTML templates
│ ├── backend-services.ts # Business logic services
│ ├── constants.ts # App constants
│ ├── auth.ts
│ ├── payment-utils.ts
│ └── utils.ts
├── hooks/
│ ├── use-auth.ts
│ └── use-mobile.ts
├── public/
│ └── placeholder.svg
├── scripts/
│ └── seed-data.ts # Database seeding
├── package.json
├── tsconfig.json
├── next.config.mjs
└── README.md
\`\`\`

---

## Running Locally

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

\`\`\`bash

# Clone or download the project

cd grocify-ecommerce

# Install dependencies

npm install --legacy-peer-deps

# Create .env.local file (optional for local testing)

echo "OWNER_EMAIL=your-email@example.com" > .env.local
echo "EMAIL_PROVIDER=resend" >> .env.local
echo "RESEND_API_KEY=your-key" >> .env.local
\`\`\`

### Development Server

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000`

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

---

## Testing Email Functionality

### Test Order Confirmation Email

1. Go to `http://localhost:3000/products`
2. Add items to cart
3. Go to `http://localhost:3000/cart`
4. Click "Proceed to Checkout"
5. Fill in shipping and payment details
6. Click "Place Order"
7. Check email inbox for confirmation

### Test Email Service

Create a test file `test-email.js`:

\`\`\`javascript
import { sendEmail } from './lib/email-service'

const testEmail = async () => {
const result = await sendEmail({
to: 'test@example.com',
subject: 'Test Email',
html: '<h1>Test Email</h1><p>This is a test</p>'
})
console.log(result)
}

testEmail()
\`\`\`

---

## Deployment to Vercel

### Step 1: Push to GitHub

\`\`\`bash
git init
git add .
git commit -m "Initial commit"
git push origin main
\`\`\`

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Add environment variables (see above)
5. Click "Deploy"

### Step 3: Verify Deployment

- Visit your Vercel URL
- Test the About page
- Test order creation and email sending

---

## Customization

### Change Owner Email

Edit `lib/email-config.ts`:
\`\`\`typescript
OWNER_EMAIL: process.env.OWNER_EMAIL || "your-email@grocify.com"
\`\`\`

### Customize Email Template

Edit `lib/email-templates.ts` to modify HTML structure and styling

### Add More Email Types

1. Create new template in `lib/email-templates.ts`
2. Call `sendEmail()` from appropriate API route
3. Add error handling

### Modify About Page

Edit `app/about/page.tsx` to update:

- Company information
- Mission and vision
- Contact details
- Statistics

---

## Troubleshooting

### Email Not Sending

**Check 1**: Verify environment variables
\`\`\`bash

# In Vercel dashboard, check Settings → Environment Variables

\`\`\`

**Check 2**: Verify API key is correct

**Check 3**: Check email logs

### Port Already in Use

\`\`\`bash
npm run dev -- -p 3001
\`\`\`

### Dependency Issues

\`\`\`bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
\`\`\`
**Note:** If you use React 19, some packages (for example older `vaul` versions) may have peer dependency ranges that don't include React 19 and will cause `npm install` to fail with `ERESOLVE`. Upgrade those packages (e.g. set `vaul` to `^1.1.2`) or run `npm install --legacy-peer-deps` as a temporary workaround.

---

## Support

For issues or questions:

- Email: support@grocify.com
- Phone: +1 (555) 123-4567
- Address: 123 Fresh Street, Green City, GC 12345

---

## License

MIT License - Feel free to use this project for personal or commercial purposes.
