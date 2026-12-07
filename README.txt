CAPITAL GRANTS WEBSITE: HOW TO USE AND EDIT

Where the site lives
GitHub Pages publishes the docs folder to https://capitalgrants.net.
Files in docs:
index.html: all the words on the home page.
styles.css: colors, fonts, and layout.
script.js: booking link, readiness check, forms, and tracking.
privacy.html: privacy policy.
404.html: the page visitors see after a broken link.
david-bruce.jpg: your photo.
og-image.jpg: the preview image LinkedIn shows when you share the site.
favicon.svg, favicon-32.png, apple-touch-icon.png: the small CG icons for browser tabs and phones.
robots.txt and sitemap.xml: help search engines find your pages.
CNAME: tells GitHub your domain name. Leave this file alone.

Edit the words
1. On GitHub, open the docs folder and click index.html.
2. Click the pencil icon.
3. Press Ctrl+F and search for the text you want to change. Leave the angle-bracket tags in place.
4. Click Commit changes. The live site updates in about one minute.

Change your booking link
Open docs/script.js. Find BOOKING_URL near the top. Replace the link between the quotes. Every consult button uses this one link.

Add client quotes
Open docs/index.html and search for CLIENT QUOTES. Follow the steps in that note. Use real quotes only, with each client's permission.

Turn on visitor tracking
1. Create a free Google Analytics 4 account at analytics.google.com, or a paid Plausible account at plausible.io.
2. Copy the tracking code the service gives you.
3. Open docs/index.html, search for ANALYTICS, and paste the code on the line below the note.
4. The site then reports these events: consult_click, form_submit, signup_submit, readiness_complete, email_click, and phone_click.

Use tracking links on LinkedIn
LinkedIn profile website field: https://capitalgrants.net/?utm_source=linkedin&utm_medium=profile&utm_campaign=profile_link
LinkedIn posts: https://capitalgrants.net/?utm_source=linkedin&utm_medium=social&utm_campaign=posts
LinkedIn messages: https://capitalgrants.net/?utm_source=linkedin&utm_medium=message&utm_campaign=outreach

Email signup
The signup box opens the visitor's email program with a signup request to you. To collect signups in a list, create a free MailerLite or Mailchimp account and send me the signup form code.

Change the colors
Open docs/styles.css. The first lines list each color, such as --navy: #14284b. Replace the code after the colon with a new color code.
