const router = require('express').Router();
const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

router.post('/', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // 1. Save to Database
        const newContact = new Contact({ name, email, message });
        await newContact.save();

        // 2. Send Email
        // Only attempt to send if credentials are present
        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            const transporter = nodemailer.createTransport({
                service: 'gmail',
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS,
                },
            });

            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: 'vedangurade4945@gmail.com', // Recipient email
                subject: `New Portfolio Message from ${name}`,
                text: `
Name: ${name}
Email: ${email}

Message:
${message}
                `,
            };

            await transporter.sendMail(mailOptions);
        } else {
            console.warn('Email credentials missing in .env. Email not sent.');
        }

        res.status(201).json({ message: 'Message sent successfully!' });
    } catch (err) {
        console.error("Contact Error:", err);
        res.status(400).json({ error: 'Error sending message', details: err.message });
    }
});

module.exports = router;
