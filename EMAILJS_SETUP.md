# EmailJS Setup Guide

## Overview
This application uses **EmailJS** to send emails directly from the frontend without needing a backend email server. EmailJS is free for up to 200 emails per month.

## Setup Steps

### 1. Create EmailJS Account
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email address

### 2. Add Email Service
1. After logging in, go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, Yahoo, etc.)
4. Follow the instructions to connect your email account:
   - For **Gmail**: You'll need to create an App Password (due to 2FA)
     - Go to Google Account → Security → 2-Step Verification → App passwords
     - Create a new app password for "Mail"
     - Use this password in EmailJS
   - For **Outlook**: Use your regular password or app password
5. Give your service a name (e.g., "Sales Outreach")
6. Click **Create Service**
7. **Copy the Service ID** (you'll need this later)

### 3. Create Email Template
1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Use this template structure:

```
Subject: {{subject}}

Hello {{to_name}},

{{message}}

Best regards,
{{from_name}}
```

4. Template variables you can use:
   - `{{to_email}}` - Recipient's email
   - `{{to_name}}` - Recipient's name
   - `{{from_name}}` - Your name/company
   - `{{subject}}` - Email subject
   - `{{message}}` - Email body
   - `{{company}}` - Lead's company
   - `{{industry}}` - Lead's industry

5. Click **Save** and **copy the Template ID**

### 4. Get Your Public Key
1. Go to **Account** → **General**
2. Find your **Public Key** (also called API Key)
3. **Copy this key**

### 5. Configure Your Application

#### Create `.env` file (if it doesn't exist)
In your `frontend` folder, create a `.env` file:

```bash
# EmailJS Configuration
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here

# API URL
VITE_API_URL=http://localhost:8000
```

#### Replace the placeholder values:
- Replace `your_public_key_here` with your Public Key from step 4
- Replace `your_service_id_here` with your Service ID from step 2
- Replace `your_template_id_here` with your Template ID from step 3

### 6. Restart Your Development Server
```bash
# Stop the current dev server (Ctrl+C)
npm run dev
```

## Usage

### Sending Emails from the App

1. **Generate AI Emails**:
   - Go to **Leads** page
   - Click on a lead to view details
   - Navigate to the "Email" tab
   - Click "Generate Email" to create an AI-powered email

2. **Send Emails**:
   - Go to **Emails** page
   - Find your draft emails
   - Click the **Send** button (yellow paper plane icon)
   - Confirm the send action

3. **Monitor Status**:
   - The Send button will show a loading spinner while sending
   - You'll get a success/error message after the email is sent

## Testing

You can test the email service by:

1. Creating a test lead with your own email
2. Generating an email for that lead
3. Sending it from the Emails page
4. Checking your inbox

## Troubleshooting

### "Failed to send email" error
- **Check your .env file**: Make sure all three values are correctly set
- **Verify your email service**: Go to EmailJS dashboard and test the connection
- **Check the browser console**: Look for specific error messages

### Emails not arriving
- **Check spam folder**: EmailJS emails might be marked as spam initially
- **Verify recipient email**: Make sure the lead's email is correct
- **Check EmailJS dashboard**: View your usage and delivery status

### "Invalid template" error
- Make sure your template ID matches exactly
- Verify the template exists in your EmailJS account

## Pricing
- **Free Tier**: 200 emails/month
- **Personal**: $7/month for 1,000 emails
- **Professional**: $15/month for 5,000 emails

## Security Notes
- Never commit your `.env` file to git
- The `.env` file is already in `.gitignore`
- EmailJS Public Key is safe to expose in frontend code
- Consider rate limiting in production

## Additional Features

You can customize the email template to include:
- Company branding
- HTML formatting
- Images and logos
- Custom headers/footers
- Dynamic content based on lead classification

Refer to [EmailJS Documentation](https://www.emailjs.com/docs/) for advanced customization.
