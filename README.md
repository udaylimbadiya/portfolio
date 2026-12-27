# Uday Limbadiya Portfolio

A responsive static website built with HTML, CSS and vanilla JavaScript. No npm, API key, backend, build step or paid service needed.

## Run locally
1. Extract the ZIP.
2. Open Uday-Portfolio in VS Code.
3. Open index.html in a browser, or use the Live Server extension.
4. The light/dark button toggles the entire site, stores the preference, and follows the OS preference until manually changed.

## Customize before publishing
- Edit config.js: email, actual LinkedIn / WhatsApp URLs and project URLs.
- Edit index.html for the visible biography, academic scores, details and certificates.
- Edit app.js, projectData, for project details, screenshots and descriptions.
- Edit style.css :root theme variables and [data-theme=dark] for colors.
- The screenshots are clipped from your provided visual designs and stored locally; use original separate portrait and real screenshots later to improve quality.
- QuickBook is described as the finance concept from your new mockup, not your older appointment-booking application.
- Google and Microsoft cards are clearly marked unverified mockups. Remove them or replace them with official credentials before sharing.
- Replace assets/resume-summary.pdf with your verified recruiter-ready resume. The included PDF is a summary generated from your design, not your official resume.
- The contact form opens a mailto draft, not a backend submission; configure a secure form provider if you want direct delivery.
- Only provided VELORR live/source URLs and GitHub profile are configured. Missing URLs are hidden rather than fabricated; verify the links before publishing.
- Review the email address in config.js against your current resume.
- No analytics or tracking service is configured by default.

## Publish to GitHub Pages
Create a GitHub repository, upload the contents of Uday-Portfolio (index.html at the repository root), then open Settings > Pages and select deployment from the main branch, root directory. Save and use GitHub's published URL.

## Structure
- index.html: semantic HTML and page sections (Home, About, Work, Certificates, Resume, Contact).
- style.css: light/dark palettes, responsive layouts and motion.
- config.js: links and contact settings.
- app.js: theme persistence, navigation, four project detail views, certificate dialogs, screenshot gallery and email draft form.
- assets/: local screenshot references and downloadable resume summary.
