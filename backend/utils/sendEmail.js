import dotenv from "dotenv";
dotenv.config();

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendEmployeeCredentials = async (
  email,
  firstName,
  password,
  role,
) => {
  console.log("Sending email to:", email);

  const response = await resend.emails.send({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Leave Management Login Credentials",
    html: `
      <h2>Welcome ${firstName}</h2>

      <p>Email: ${email}</p>
      <p>Password: ${password}</p>
      <p>Role: ${role}</p>
      <p>Please login and change your password after first login.</p>

    `,
  });

  console.log("RESEND RESPONSE:", response);

  return response;
};
