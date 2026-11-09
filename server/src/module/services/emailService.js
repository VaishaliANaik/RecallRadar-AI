
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendSupplierCredentials = async (
  email,
  name,
  temporaryPassword
) => {
  await transporter.sendMail({
    from: `"RecallRadar AI" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "Your RecallRadar AI Supplier Account",
    text: `
Hello ${name},

Your supplier account has been created successfully.

Login URL: http://localhost:5173/supplier/login
Email: ${email}
Temporary Password: ${temporaryPassword}

Please log in and change your temporary password before accessing your dashboard.

Regards,
RecallRadar AI Team
    `,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:550px;margin:auto;padding:25px;border:1px solid #eee;border-radius:12px">
        <h2 style="color:#6d4aff">Welcome to RecallRadar AI!</h2>
        <p>Hello ${escapeHtml(name)},</p>
        <p>Your supplier account has been created successfully.</p>
        <p><b>Email:</b> ${escapeHtml(email)}</p>
        <p><b>Temporary Password:</b></p>
        <div style="padding:15px;background:#f3f0ff;border-radius:8px;font-size:20px;font-weight:bold;letter-spacing:2px">
          ${escapeHtml(temporaryPassword)}
        </div>
        <p>Log in using your credentials and change your temporary password before accessing your dashboard.</p>
        <p><a href="http://localhost:5173/supplier/login">Login to Supplier Portal</a></p>
        <p>Regards,<br/>RecallRadar AI Team</p>
      </div>
    `
  });
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}
