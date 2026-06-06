const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const fetch = require("node-fetch");
const path = require("path");
const compression = require("compression"); // ✅ Gzip

const domainRequestTemplate = require("./templates/domainRequestTemplate");
const hostingRequestTemplate = require("./templates/hostingRequestTemplate");
const businessInquiryTemplate = require("./templates/businessInquiryTemplate");
const growthInquiryTemplate = require("./templates/growthInquiryTemplate");
const businessEmailTemplate = require("./templates/businessEmailTemplate");
const businessGrowthTemplate = require("./templates/businessGrowthTemplate");
const smmTemplate = require("./templates/smmTemplate");
const securityTemplate = require("./templates/securityTemplate");
const sendServiceTemplate = require("./templates/sendServiceTemplate");
const sendServiceContactTemplate = require("./templates/sendServiceContactTemplate");
const sendServiceHomeTemplate = require("./templates/sendServiceHomeTemplate");

const app = express();
app.use(compression()); // ✅ Active
app.use(cors());
app.use(express.json());

// SMTP Configuration
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        user: "webenquiryformm@gmail.com",
        pass: "fbyz giyy qryp mswn",
    },
});

// API Routes
app.post("/api/send-domain-request", async (req, res) => {
    try {
        const { name, email, domain, message, recaptchaToken } = req.body;
        if (!name || !email || !domain || !recaptchaToken) {
            return res.json({ success: false, message: "Missing required fields or reCAPTCHA token." });
        }
        const secretKey = "6LeswQcsAAAAALYRQRRRvrrod9QY3feWjanHzWSh";
        const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
        const captchaResponse = await fetch(verifyURL, { method: "POST" });
        const captchaResult = await captchaResponse.json();
        if (!captchaResult.success) {
            return res.json({ success: false, message: "reCAPTCHA verification failed. Please try again." });
        }
        const htmlContent = domainRequestTemplate({ name, email, domain, message });
        await transporter.sendMail({
            from: `"MBW Website Form" <webenquiryformm@gmail.com>`,
            to: "contact@mbwit.net",
            subject: "New Domain Assistance Request",
            html: htmlContent,
        });
        return res.json({ success: true });
    } catch (error) {
        console.error("❌ Error sending domain request:", error);
        return res.json({ success: false, message: "Server error occurred." });
    }
});

app.post("/api/send-hosting-request", async (req, res) => {
    try {
        const { name, email, message, recaptchaToken } = req.body;
        if (!name || !email || !message || !recaptchaToken) {
            return res.json({ success: false, message: "Missing required fields or reCAPTCHA token." });
        }
        const secretKey = "6LeswQcsAAAAALYRQRRRvrrod9QY3feWjanHzWSh";
        const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
        const captchaResponse = await fetch(verifyURL, { method: "POST" });
        const captchaResult = await captchaResponse.json();
        if (!captchaResult.success) {
            return res.json({ success: false, message: "reCAPTCHA verification failed. Please try again." });
        }
        const htmlContent = hostingRequestTemplate({ name, email, message });
        await transporter.sendMail({
            from: `"Website Hosting Inquiry" <webenquiryformm@gmail.com>`,
            to: "contact@mbwit.net",
            subject: "New Web Hosting Inquiry",
            html: htmlContent,
        });
        return res.json({ success: true });
    } catch (error) {
        console.error("Hosting Request Error:", error);
        return res.json({ success: false, message: "Server error occurred." });
    }
});

app.post("/api/send-business-inquiry", async (req, res) => {
    try {
        const { name, email, phone, businessName, message, recaptchaToken } = req.body;
        if (!name || !email || !message || !recaptchaToken) {
            return res.json({ success: false, message: "Missing required fields or reCAPTCHA token." });
        }
        const secretKey = "6LeswQcsAAAAALYRQRRRvrrod9QY3feWjanHzWSh";
        const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
        const captchaResponse = await fetch(verifyURL, { method: "POST" });
        const captchaResult = await captchaResponse.json();
        if (!captchaResult.success) {
            return res.json({ success: false, message: "reCAPTCHA verification failed. Please try again." });
        }
        const htmlContent = businessInquiryTemplate({ name, email, phone, businessName, message });
        await transporter.sendMail({
            from: `"Business Inquiry" <webenquiryformm@gmail.com>`,
            to: "contact@mbwit.net",
            subject: "New Website Inquiry Received",
            html: htmlContent,
        });
        return res.json({ success: true });
    } catch (error) {
        console.error("❌ Business inquiry error:", error);
        return res.json({ success: false, message: "Server error occurred." });
    }
});

app.post("/api/send-growth-inquiry", async (req, res) => {
    try {
        const { name, email, phone, message, recaptchaToken } = req.body;
        if (!name || !email || !phone || !recaptchaToken) {
            return res.json({ success: false, message: "Missing required fields or reCAPTCHA token." });
        }
        const secretKey = "6LeswQcsAAAAALYRQRRRvrrod9QY3feWjanHzWSh";
        const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
        const captchaResponse = await fetch(verifyURL, { method: "POST" });
        const captchaResult = await captchaResponse.json();
        if (!captchaResult.success) {
            return res.json({ success: false, message: "reCAPTCHA verification failed. Please try again." });
        }
        const htmlContent = growthInquiryTemplate({ name, email, phone, message });
        await transporter.sendMail({
            from: `"Website Inquiry" <webenquiryformm@gmail.com>`,
            to: "contact@mbwit.net",
            subject: "New Digital Marketing Inquiry",
            html: htmlContent,
        });
        return res.json({ success: true });
    } catch (error) {
        console.error("❌ Error sending inquiry:", error);
        return res.json({ success: false, message: "Server error occurred." });
    }
});

app.post("/api/send-smm-request", async (req, res) => {
    try {
        const { name, email, phone, message, recaptchaToken } = req.body;
        if (!name || !email || !phone || !recaptchaToken) {
            return res.json({ success: false, message: "Missing required fields or reCAPTCHA token." });
        }
        const secretKey = "6LeswQcsAAAAALYRQRRRvrrod9QY3feWjanHzWSh";
        const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
        const captchaResponse = await fetch(verifyURL, { method: "POST" });
        const captchaResult = await captchaResponse.json();
        if (!captchaResult.success) {
            return res.json({ success: false, message: "reCAPTCHA verification failed. Please try again." });
        }
        const htmlContent = smmTemplate({ name, email, phone, message });
        await transporter.sendMail({
            from: `"MBW Website Form" <webenquiryformm@gmail.com>`,
            to: "contact@mbwit.net",
            subject: "New Social Media Marketing Inquiry",
            html: htmlContent,
        });
        return res.json({ success: true });
    } catch (err) {
        console.error("❌ Error:", err);
        return res.json({ success: false, message: "Server error occurred." });
    }
});

app.post("/api/send-business-email-request", async (req, res) => {
    try {
        const { name, email, companyName, numberOfUsers, message, recaptchaToken } = req.body;
        if (!name || !email || !recaptchaToken) {
            return res.json({ success: false, message: "Missing required fields or reCAPTCHA token." });
        }
        const secretKey = "6LeswQcsAAAAALYRQRRRvrrod9QY3feWjanHzWSh";
        const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
        const captchaResponse = await fetch(verifyURL, { method: "POST" });
        const captchaResult = await captchaResponse.json();
        if (!captchaResult.success) {
            return res.json({ success: false, message: "reCAPTCHA verification failed. Please try again." });
        }
        const htmlContent = businessEmailTemplate({ name, email, companyName, numberOfUsers, message });
        await transporter.sendMail({
            from: `"Website Forms" <webenquiryformm@gmail.com>`,
            to: "contact@mbwit.net",
            subject: "Email Service Request",
            html: htmlContent,
        });
        return res.json({ success: true });
    } catch (error) {
        return res.json({ success: false, message: "Server error occurred." });
    }
});

app.post("/api/send-security-inquiry", async (req, res) => {
    try {
        const { name, email, phone, message, recaptchaToken } = req.body;
        if (!name || !email || !message || !recaptchaToken) {
            return res.json({ success: false, message: "Missing required fields or reCAPTCHA token." });
        }
        const secretKey = "6LeswQcsAAAAALYRQRRRvrrod9QY3feWjanHzWSh";
        const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
        const captchaResponse = await fetch(verifyURL, { method: "POST" });
        const captchaResult = await captchaResponse.json();
        if (!captchaResult.success) {
            return res.json({ success: false, message: "reCAPTCHA verification failed. Please try again." });
        }
        const htmlContent = securityTemplate({ name, email, phone, message });
        await transporter.sendMail({
            from: `"MBW Website Form" <webenquiryformm@gmail.com>`,
            to: "contact@mbwit.net",
            subject: "New Security Inquiry",
            html: htmlContent,
        });
        return res.json({ success: true });
    } catch (error) {
        return res.json({ success: false, message: "Server error occurred." });
    }
});

app.post("/api/send-business-growth-request", async (req, res) => {
    try {
        const { name, phone, email, businessName, message, recaptchaToken } = req.body;
        if (!name || !phone || !email || !recaptchaToken) {
            return res.json({ success: false, message: "Missing required fields or reCAPTCHA." });
        }
        const secretKey = "6LeswQcsAAAAALYRQRRRvrrod9QY3feWjanHzWSh";
        const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
        const captchaResponse = await fetch(verifyURL, { method: "POST" });
        const captchaResult = await captchaResponse.json();
        if (!captchaResult.success) {
            return res.json({ success: false, message: "reCAPTCHA verification failed. Try again." });
        }
        const htmlContent = businessGrowthTemplate({ name, phone, email, businessName, message });
        await transporter.sendMail({
            from: `"Website Forms" <webenquiryformm@gmail.com>`,
            to: "contact@mbwit.net",
            subject: "New Mobile App Inquiry",
            html: htmlContent,
        });
        return res.json({ success: true });
    } catch (error) {
        console.error("Error:", error);
        return res.json({ success: false, message: "Server error occurred." });
    }
});

app.post("/api/send-service-request", async (req, res) => {
    try {
        const { fullName, email, phone, service, message, recaptchaToken } = req.body;
        if (!fullName || !email || !phone || !service || !message || !recaptchaToken) {
            return res.json({ success: false, message: "Missing required fields or reCAPTCHA token." });
        }
        const secretKey = "6LeswQcsAAAAALYRQRRRvrrod9QY3feWjanHzWSh";
        const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
        const captchaResponse = await fetch(verifyURL, { method: "POST" });
        const captchaResult = await captchaResponse.json();
        if (!captchaResult.success) {
            return res.json({ success: false, message: "reCAPTCHA verification failed." });
        }
        const htmlContent = sendServiceTemplate(req.body);
        await transporter.sendMail({
            from: `"MBW Website Form" <webenquiryformm@gmail.com>`,
            to: "contact@mbwit.net",
            subject: "New General Inquiry",
            html: htmlContent,
        });
        return res.json({ success: true });
    } catch (error) {
        console.error("❌ Error sending service request:", error);
        res.json({ success: false, message: "Server error occurred." });
    }
});

app.post("/api/send-service-request-contact", async (req, res) => {
    try {
        const { fullName, email, phone, service, message, recaptchaToken } = req.body;
        if (!fullName || !email || !phone || !service || !message || !recaptchaToken) {
            console.warn("⚠️ Missing fields in contact-page request:", { fullName, email, phone, service, message, hasToken: !!recaptchaToken });
            return res.json({ success: false, message: "Missing required fields or reCAPTCHA verification." });
        }

        // Additional check for service array
        if (Array.isArray(service) && service.length === 0) {
            return res.json({ success: false, message: "Please select at least one service." });
        }
        const secretKey = "6LeswQcsAAAAALYRQRRRvrrod9QY3feWjanHzWSh";
        const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
        const captchaResponse = await fetch(verifyURL, { method: "POST" });
        const captchaResult = await captchaResponse.json();
        if (!captchaResult.success) {
            return res.json({ success: false, message: "reCAPTCHA verification failed. Please try again." });
        }
        const htmlContent = sendServiceContactTemplate(req.body);
        await transporter.sendMail({
            from: `"MBW Website Form" <webenquiryformm@gmail.com>`,
            to: "contact@mbwit.net",
            subject: "New General Enquiry",
            html: htmlContent,
        });
        return res.json({ success: true });
    } catch (error) {
        console.error("❌ Error in /api/send-service-request-contact:", error);
        return res.json({ success: false, message: "Server error occurred: " + error.message });
    }
});

app.post("/api/send-service-request-home", async (req, res) => {
    try {
        const { name, email, phone, service, message, recaptchaToken } = req.body;
        if (!name || !email || !phone || !service || !message || !recaptchaToken) {
            console.warn("⚠️ Missing fields in home-contact request:", { name, email, phone, service, message, hasToken: !!recaptchaToken });
            return res.json({ success: false, message: "Missing required fields or reCAPTCHA verification." });
        }
        const secretKey = "6LeswQcsAAAAALYRQRRRvrrod9QY3feWjanHzWSh";
        const verifyURL = `https://www.google.com/recaptcha/api/siteverify?secret=${secretKey}&response=${recaptchaToken}`;
        const captchaResponse = await fetch(verifyURL, { method: "POST" });
        const captchaResult = await captchaResponse.json();
        if (!captchaResult.success) {
            return res.json({ success: false, message: "reCAPTCHA verification failed." });
        }
        const htmlContent = sendServiceHomeTemplate(req.body);
        await transporter.sendMail({
            from: `"MBW Website Form" <webenquiryformm@gmail.com>`,
            to: "contact@mbwit.net",
            subject: "New General Inquiry",
            html: htmlContent,
        });
        return res.json({ success: true });
    } catch (error) {
        return res.json({ success: false, message: "Server error: " + error.message });
    }
});

// Serve static files from frontend with robust path detection
const fs = require('fs');
const getFrontendPath = () => {
    const possiblePaths = [
        path.join(__dirname, "../frontend/build"), // Local Dev
        path.join(__dirname, "build"),             // Build inside backend
        path.join(__dirname, "../frontend"),       // CloudPanel (Sibling folder, direct files)
        path.join(__dirname, "../public_html"),    // Standard Shared Hosting (sibling)
        path.join(__dirname, "../../public_html"), // Standard Shared Hosting (parent)
        path.join(__dirname, "public")             // Fallback
    ];

    for (const p of possiblePaths) {
        if (fs.existsSync(p) && fs.existsSync(path.join(p, "index.html"))) {
            console.log("✅ Serving frontend from:", p);
            return p;
        }
    }
    console.warn("⚠️ Frontend build not found in common locations. Defaulting to dev path.");
    return path.join(__dirname, "../frontend/build");
};

const frontendPath = getFrontendPath();
console.log(`📁 Frontend path: ${frontendPath}`);
app.use(express.static(frontendPath));

// ✅ Catch-all route to serve index.html for client-side routing
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
});

// Start server
const PORT = 2000;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`✅ Server running on port ${PORT}`);
    console.log(`✅ Serving from: ${frontendPath}`);
});
