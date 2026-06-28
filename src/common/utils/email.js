import nodemailer from "nodemailer";
import { env } from "../../config/env.service.js";
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: env.account_gmail,
    pass: env.accout_password,
  },
});

export const sendEmails = async ({ to, subject, html }) => {
  const information = await transporter.sendMail({
    from: `ahmed nasser <${env.account_gmail}>`,
    to,
    subject,
    html,
  });
  console.log("email sent ✔");
};
