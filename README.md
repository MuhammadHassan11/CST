# City Service Transport — React company profile

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code / terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open the local URL printed by Vite.

## Build for hosting
Run `npm run build`. Upload the generated `dist` folder to your static hosting provider.

## Pages
- Home
- About
- Work (with individual detail pages for each work category)
- Services
- Contact

## Before publishing
- Replace the sample email, phone number and address in `src/App.jsx` and `letterhead/letterhead.html`.
- The enquiry form is currently a front-end demo. Connect it to an email service or backend to receive submissions.
- Images are loaded from Unsplash and require an internet connection.
- If hosting on a server that does not support SPA fallback, configure it to serve `index.html` for application routes.

## Letterhead
Open `letterhead/letterhead.html` in a browser and print / save as PDF on A4 paper.
