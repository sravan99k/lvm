# Email Setup Instructions for Contact Form

## Quick Setup (5 minutes)

Your contact form is now ready to send emails! Just follow these steps:

### Step 1: Get Your Free Web3Forms Access Key

1. Go to **https://web3forms.com**
2. Click **"Get Started Free"**
3. Enter your email: **Lyricvideo.submissions@gmail.com**
4. Click **"Create Access Key"**
5. Copy the access key they give you (looks like: `abc123-def456-ghi789`)

### Step 2: Add the Access Key to Your Website

1. Open the file: `src/components/ContactSection.tsx`
2. Find line 21 where it says:
   ```typescript
   access_key: 'YOUR_WEB3FORMS_ACCESS_KEY',
   ```
3. Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your actual key:
   ```typescript
   access_key: 'abc123-def456-ghi789', // Your actual key here
   ```
4. Save the file

### Step 3: Test Your Form

1. Go to your website
2. Fill out the contact form
3. Click "Send Message"
4. Check your email inbox for the submission!

---

## What You'll Receive

When someone submits the form, you'll get an email with:
- **Name**: The person's name
- **Email**: Their email address
- **Instagram**: Their Instagram handle
- **Project Type**: Which package they selected
- **Message**: Their project details

---

## Features Included

✅ **Email Notifications** - All submissions sent to Lyricvideo.submissions@gmail.com
✅ **Instagram Handle Field** - Collect their social media
✅ **Updated Pricing** - $40, $60, $150 packages
✅ **Compact Design** - Fits perfectly on laptop screens
✅ **Spam Protection** - Built-in bot protection
✅ **Free Forever** - Web3Forms free plan includes 250 submissions/month

---

## Alternative: Use EmailJS (Optional)

If you prefer EmailJS instead:

1. Go to **https://www.emailjs.com**
2. Create a free account
3. Set up email service
4. Get your credentials
5. Update the form code accordingly

---

## Need Help?

If you have any issues:
- Check Web3Forms documentation: https://docs.web3forms.com
- Make sure your access key is correctly pasted
- Check browser console for any errors

---

**That's it! Your contact form is now fully functional! 🎉**
