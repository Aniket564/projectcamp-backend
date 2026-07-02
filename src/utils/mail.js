import Mailgen from "mailgen";
import nodemailer from "nodemailer";

const sendEmail = async (options)=>{
    const mailGenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Your App Name",
            link: "https://yourapp.com"
        }
    });

    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent);
    
    const emailHtml = mailGenerator.generate(options.mailgenContent);
    
    const transporter = nodemailer.createTransport({
        host: process.env.MAILTRAP_SMTP_HOST,
        port: process.env.MAILTRAP_SMTP_PORT,
        auth: {
            user: process.env.MAILTRAP_SMTP_USER,
            pass: process.env.MAILTRAP_SMTP_PASS
        }
    })

    const mail = {
        from: "mail.taskmanager@example.com",
        to: options.to,
        subject: options.subject,
        text: emailTextual,
        html: emailHtml
    }
    try{
        await transporter.sendMail(mail);
    }catch(error){
        console.error("email service failed. Make sure that you have porvide your MAILTRAP credentials in .env file")
        console.error("Error: ",error);
    }
}

const emailVerificationMailgenContent = (username,verificationUrl)=>{
    return{
        body:{
            name: username,
            intro: "Welcome to our service! We're excited to have you on board.",
            action: {
                instructions: "To verify your email address, please click the button below:",
                button: {
                    color: "#22BC66", // Optional action button color
                    text: "Verify Email Address",
                    link: verificationUrl
                }
            },
            outro: "If you did not sign up for this account, please ignore this email."
        }
    }
}


const forgotPasswordMailgenContent = (username, resetUrl)=>{
    return{
        body:{
            name: username,
            intro: "Welcome to our service! We're excited to have you on board.",
            action: {
                instructions: "To reset your password, please click the button below:",
                button: {
                    color: "#22BC66", // Optional action button color
                    text: "Reset Password",
                    link: resetUrl
                }
            },
            outro: "If you did not sign up for this account, please ignore this email."
        }
    }
}

export{ 
    emailVerificationMailgenContent,
    forgotPasswordMailgenContent,sendEmail
 }
