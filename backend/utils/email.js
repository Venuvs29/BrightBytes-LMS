const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

const sendWelcomeEmail = async (userEmail, userName) => {
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';

    const htmlContent = `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8" />
      <style>
        body { font-family: 'Inter', Arial, sans-serif; background: #f9fafb; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 40px auto; background: #fff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.08); }
        .header { background: #fff; padding: 32px 40px 24px; text-align: center; border-bottom: 2px solid #f0f0f0; }
        .logo-text { font-size: 28px; font-weight: 800; letter-spacing: -0.5px; }
        .logo-bright { color: #F97316; }
        .logo-bytes { color: #3B82F6; }
        .logo-badge { display: inline-block; background: #1a1a1a; color: #fff; width: 42px; height: 42px; border-radius: 10px; line-height: 42px; text-align: center; font-weight: 800; font-size: 18px; margin-right: 10px; vertical-align: middle; }
        .body { padding: 40px; }
        .greeting { font-size: 20px; font-weight: 700; color: #111; margin-bottom: 16px; }
        .text { font-size: 15px; color: #444; line-height: 1.7; margin-bottom: 16px; }
        .cta-btn { display: inline-block; background: linear-gradient(135deg, #F97316, #fb923c); color: #fff; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: 700; font-size: 16px; margin-top: 8px; }
        .footer { background: #f9fafb; padding: 24px 40px; text-align: center; font-size: 13px; color: #888; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div>
            <span class="logo-badge">BB</span>
            <span class="logo-text"><span class="logo-bright">Bright</span><span class="logo-bytes">Bytes</span></span>
          </div>
          <p style="color:#666; margin:8px 0 0; font-size:14px;">Learning Platform</p>
        </div>
        <div class="body">
          <div class="greeting">Hello ${userName}, Welcome to BrightBytes! 🎉</div>
          <p class="text">
            We're thrilled to have you join the <strong>BrightBytes Learning Platform</strong>. 
            Your account has been created successfully and you're ready to start your learning journey.
          </p>
          <p class="text">
            Explore our structured courses in Python, JavaScript, React, Machine Learning, AI, 
            Cloud Computing, and much more — all taught through high-quality video lessons.
          </p>
          <p class="text" style="font-style: italic; color: #F97316; font-weight: 600;">
            "Every expert was once a beginner. Start your learning journey today." 🚀
          </p>
          <a href="${frontendUrl}" class="cta-btn">Start Learning Now →</a>
        </div>
        <div class="footer">
          <p>Happy Learning,<br/><strong style="color:#F97316;">Bright</strong><strong style="color:#3B82F6;">Bytes</strong> Team</p>
          <p style="margin-top:8px;"><a href="${frontendUrl}" style="color:#3B82F6;">${frontendUrl}</a></p>
        </div>
      </div>
    </body>
  </html>
  `;

    try {
        await transporter.sendMail({
            from: `"BrightBytes Learning" <${process.env.SMTP_USER}>`,
            to: userEmail,
            subject: '🎉 Welcome to BrightBytes Learning Platform!',
            html: htmlContent,
        });
        console.log(`✅ Welcome email sent to ${userEmail}`);
    } catch (err) {
        console.error('❌ Failed to send welcome email:', err.message);
    }
};

module.exports = { sendWelcomeEmail };
