import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

export const verifyMail = async (token, email) => {

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.mailUser,
            pass: process.env.mailPass,
        },
    });
    const verifyLink = `http://localhost:5173/verify/${token}`;

    const mailConfigurations = {
        from: process.env.mailUser,
        to: email,
        subject: "Email Verification",
        text: `Thank you for registering.Please verify your email by clicking this link:${verifyLink}
        This link will expire in 5 minutes.
        If you did not create this account, please ignore this email.
    `,

    };

    transporter.sendMail(mailConfigurations, function (error, info) {
        if (error) {
            console.error("Error sending email:", error);
            throw new Error(error);
        }
        console.log("Email Sent Successfully");
        console.log(info);
    });
};