import emailjs from '@emailjs/browser';

// EmailJS Configuration
// To set up:
// 1. Go to https://www.emailjs.com/
// 2. Create an account and get your Public Key
// 3. Create an email service (Gmail, Outlook, etc.)
// 4. Create an email template
// 5. Replace the values below with your actual credentials

const EMAILJS_CONFIG = {
    PUBLIC_KEY: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY',
    SERVICE_ID: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID',
    TEMPLATE_ID: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID'
};

// Initialize EmailJS
emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);

/**
 * Send an email using EmailJS
 * @param {Object} templateParams - Parameters for the email template
 * @param {string} templateParams.to_email - Recipient email
 * @param {string} templateParams.to_name - Recipient name
 * @param {string} templateParams.from_name - Sender name
 * @param {string} templateParams.subject - Email subject
 * @param {string} templateParams.message - Email message body
 * @returns {Promise} EmailJS response
 */
export const sendEmail = async (templateParams) => {
    try {
        const response = await emailjs.send(
            EMAILJS_CONFIG.SERVICE_ID,
            EMAILJS_CONFIG.TEMPLATE_ID,
            templateParams
        );
        console.log('Email sent successfully!', response.status, response.text);
        return { success: true, response };
    } catch (error) {
        console.error('Failed to send email:', error);
        throw error;
    }
};

/**
 * Send an AI-generated email to a lead
 * @param {Object} leadData - Lead information
 * @param {string} emailContent - AI-generated email content
 * @returns {Promise} EmailJS response
 */
export const sendLeadEmail = async (leadData, emailContent) => {
    const templateParams = {
        to_email: leadData.email,
        to_name: leadData.name,
        from_name: 'Sales Team',
        subject: `Personalized Message for ${leadData.company}`,
        message: emailContent,
        company: leadData.company,
        industry: leadData.industry
    };

    return sendEmail(templateParams);
};

/**
 * Send a test email
 * @param {string} toEmail - Recipient email
 * @returns {Promise} EmailJS response
 */
export const sendTestEmail = async (toEmail) => {
    const templateParams = {
        to_email: toEmail,
        to_name: 'Test User',
        from_name: 'LeadScore AI',
        subject: 'Test Email from LeadScore AI',
        message: 'This is a test email to verify EmailJS configuration is working correctly.'
    };

    return sendEmail(templateParams);
};

export default {
    sendEmail,
    sendLeadEmail,
    sendTestEmail
};
