import nodemailer from 'nodemailer'
// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
    service: 'gmail',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
        user: "asmitabhandari349@gmail.com",
        pass: 'yvfzkdymrchrices' ,
    },
});

// Wrap in an async IIFE so we can use await.
export const sendMail = async ({to,subject,text,html}) => {
    try{
    const info = await transporter.sendMail({
        from: `"ROBOTICS"  <${process.env.EMAIL_USER}>`,
        to,
        subject,
        text,
        html,
    });
 console.log("Email sent:", info.messageId);
  } catch (error) {
    console.error("Send mail error:", error);
    throw error;
  }
};
