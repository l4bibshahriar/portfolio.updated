PORTFOLIO UPDATE SETUP

Files: index.html, style.css, script.js, assets/avatar.png, api/contact.js

1. Deploy to Vercel (the api/contact.js serverless endpoint is required for the contact form).
2. In Vercel Project Settings > Environment Variables, add DISCORD_CONTACT_WEBHOOK with your Discord webhook URL.
3. Redeploy after adding the variable. Do NOT put the webhook URL in client-side files.
4. The included assets/avatar.png is a temporary initials avatar. Replace it with your own profile photo while keeping the filename.

Security: the webhook URL shared in chat should be treated as exposed. Delete/rotate that webhook in Discord and use the newly generated URL only in the Vercel environment variable.
