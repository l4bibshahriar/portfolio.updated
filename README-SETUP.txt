PORTFOLIO UPDATE SETUP

Files: index.html, style.css, script.js, assets/avatar.png, assets/certificates/, api/contact.js

1. Deploy the project to Vercel with the project folder as the deployment root (the api/contact.js endpoint is required for the contact form).
2. In Vercel Project Settings > Environment Variables, add DISCORD_CONTACT_WEBHOOK with your newly rotated Discord webhook URL.
3. Redeploy after adding the variable. Never place the webhook URL in browser-side files.
4. Replace assets/avatar.png with your profile image, keeping that filename.
5. Place certificate image files in assets/certificates/ and use the filenames cert1.jpg, cert2.jpg, cert3.jpg (or update the matching image paths in index.html).

If the form fails, the page now displays the endpoint error detail to help troubleshoot configuration or Discord responses. Rotate any webhook previously shared publicly.
