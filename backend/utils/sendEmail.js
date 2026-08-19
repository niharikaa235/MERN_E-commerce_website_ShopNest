const nodemailer = require('nodemailer');

let cachedTestAccount = null;

const sendEmail = async ({ email, subject, message }) => {
  // Extract 6-digit OTP from message if present
  const otpMatch = message ? message.match(/\b\d{6}\b/) : null;
  const otpCode = otpMatch ? otpMatch[0] : null;

  const hasGmailCreds =
    process.env.GMAIL_USER &&
    process.env.GMAIL_PASS &&
    !process.env.GMAIL_USER.includes('your_email') &&
    !process.env.GMAIL_PASS.includes('your_email') &&
    !process.env.GMAIL_PASS.includes('your_google_app_password');

  if (hasGmailCreds) {
    try {
      const cleanPass = process.env.GMAIL_PASS.replace(/\s+/g, '');
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: process.env.GMAIL_USER,
          pass: cleanPass,
        },
      });

      const mailOptions = {
        from: `"ShopNest Support" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: subject,
        html: message,
      };

      await transporter.sendMail(mailOptions);
      console.log(`📧 [GMAIL SENT] Email successfully sent via Gmail to ${email}`);
      if (otpCode) {
        console.log(`🔑 [OTP CODE] ${email} -> ${otpCode}`);
      }
      return { success: true, mode: 'gmail' };
    } catch (error) {
      console.warn(`⚠️ Gmail sending failed (${error.message}). Falling back to terminal console preview...`);
    }
  }

  // Development Fallback Mode: Print OTP directly to terminal console immediately
  console.log(`\n======================================================`);
  console.log(`📧 [DEV EMAIL SIMULATOR] To: ${email}`);
  console.log(`📌 Subject: ${subject}`);
  if (otpCode) {
    console.log(`🔑 [DEV MODE OTP CODE]: ${otpCode} (For ${email})`);
  }
  console.log(`======================================================\n`);

  // Attempt Ethereal test email in background non-blocking, so HTTP requests never hang
  (async () => {
    try {
      if (!cachedTestAccount) {
        cachedTestAccount = await nodemailer.createTestAccount();
      }

      const testTransporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: cachedTestAccount.user,
          pass: cachedTestAccount.pass,
        },
      });

      const mailOptions = {
        from: '"ShopNest Support" <no-reply@shopnest.com>',
        to: email,
        subject: subject,
        html: message,
      };

      const info = await testTransporter.sendMail(mailOptions);
      const previewUrl = nodemailer.getTestMessageUrl(info);
      if (previewUrl) {
        console.log(`🔗 Ethereal Preview URL: ${previewUrl}`);
      }
    } catch (err) {
      // Ethereal failed or timed out silently, console log already handled
    }
  })();

  return { success: true, mode: 'console', otp: otpCode };
};

module.exports = sendEmail;
