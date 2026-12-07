CAPITAL GRANTS WEBSITE: HOW TO USE AND EDIT

Where the site lives
The live site files sit in the docs folder. GitHub Pages publishes the docs folder to capitalgrants.net.
Files in docs:
index.html holds all the words on the site.
styles.css holds the colors, fonts, and layout.
script.js runs the readiness check, the consult form, the email signup, and the phone button.
david-bruce.jpg is your About photo.
CNAME tells GitHub your domain name. Leave this file alone.

Edit the words
1. On GitHub, open the docs folder and click index.html.
2. Click the pencil icon.
3. Press Ctrl+F and search for the text you want to change. Leave the angle-bracket tags in place.
4. Click Commit changes. The live site updates in about one minute.

Add your booking link
Open docs/script.js. Find BOOKING_URL = "". Paste your Calendly or other booking link between the quotes. Every consult button then opens your booking page.

Email signup
The signup box opens the visitor's email program with a signup request to you. To collect signups in a list, create a free account with a newsletter service such as MailerLite or Mailchimp and send me the signup form code.

Change the colors
Open docs/styles.css. The first lines list each color, such as --navy: #14284b. Replace the code after the colon with a new color code.
