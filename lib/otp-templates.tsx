// Email templates for OTP verification

export function getOTPEmailTemplate(otp: string, name?: string): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Verify Your Email - Grocify</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 0;">
        <table role="presentation" style="width: 100%; max-width: 600px; border-collapse: collapse; background-color: #ffffff; border-radius: 12px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
          
          <!-- Header -->
          <tr>
            <td style="padding: 40px 40px 20px; text-align: center; background-color: #22c55e; border-radius: 12px 12px 0 0;">
              <h1 style="margin: 0; color: #ffffff; font-size: 28px; font-weight: bold;">Grocify</h1>
              <p style="margin: 8px 0 0; color: rgba(255,255,255,0.9); font-size: 14px;">Fresh groceries, delivered to your door</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px;">
              <h2 style="margin: 0 0 16px; color: #1a1a1a; font-size: 24px; font-weight: 600;">Verify Your Email</h2>
              <p style="margin: 0 0 24px; color: #666666; font-size: 16px; line-height: 1.6;">
                ${name ? `Hi ${name},` : "Hi there,"}<br><br>
                Thank you for signing up with Grocify! Please use the verification code below to complete your registration.
              </p>
              
              <!-- OTP Code Box -->
              <div style="background-color: #f8f9fa; border: 2px dashed #22c55e; border-radius: 12px; padding: 24px; text-align: center; margin: 24px 0;">
                <p style="margin: 0 0 8px; color: #666666; font-size: 14px; text-transform: uppercase; letter-spacing: 1px;">Your Verification Code</p>
                <p style="margin: 0; color: #22c55e; font-size: 36px; font-weight: bold; letter-spacing: 8px;">${otp}</p>
              </div>
              
              <p style="margin: 24px 0 0; color: #999999; font-size: 14px; line-height: 1.6;">
                This code will expire in <strong>5 minutes</strong>.<br>
                If you didn't request this code, please ignore this email.
              </p>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="padding: 24px 40px; background-color: #f8f9fa; border-radius: 0 0 12px 12px; text-align: center;">
              <p style="margin: 0; color: #999999; font-size: 12px;">
                &copy; ${new Date().getFullYear()} Grocify. All rights reserved.<br>
                Fresh groceries delivered with care.
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`
}

export function getOTPTextTemplate(otp: string, name?: string): string {
  return `
${name ? `Hi ${name},` : "Hi there,"}

Thank you for signing up with Grocify!

Your verification code is: ${otp}

This code will expire in 5 minutes.

If you didn't request this code, please ignore this email.

- The Grocify Team
`
}
