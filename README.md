# Lahiru Avishka | Portfolio

Stack: React 18, Vite, Tailwind CSS 4, Node.js + Express (contact form), Nodemailer.

## Setup
1. Put your photo at `public/images/lahiru.jpg`.
2. `npm install`
3. Copy `.env.example` to `.env` and fill in your SMTP details.

## Develop
Run in two terminals:
- `npm run server`  (API on :5000)
- `npm run dev`     (site on :5173, proxies /api to the server)

## Production
`npm start` builds the site and serves it with the API from one Node process.

## Edit content
All text (projects, experience, skills) is in `src/data.js`.

## Deploy on Vercel
`api/contact.js` is the Vercel serverless version of the contact endpoint. Import the repo on vercel.com (Vite is detected automatically) and add the five variables from `.env.example` under Settings > Environment Variables.
