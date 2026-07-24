# Rooted Grounds Landscaping — Demo Site

A Next.js (App Router) demo site for a fictional landscaping/contractor business, built as a portfolio piece for pitching local landscaping and lawn-care clients.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3002


## Deploy

Push this folder to a GitHub repo, then import it in [Vercel](https://vercel.com) — no config needed, it'll detect Next.js automatically and deploy for free.

## Structure

- `app/layout.js` — root layout, loads Fraunces / Work Sans / Space Mono fonts
- `app/page.js` — the full one-page site (hero, services, gallery, process, testimonial, contact)
- `app/EstimateForm.js` — the contact form as a small client component (needs interactivity for the submit state)
- `app/globals.css` — all styling

## To make this real for an actual client

- Swap the before/after gallery placeholders for real photos (or the client's own property, shot as part of the sale)
- Wire the estimate form to an email service (e.g. Resend) or a CRM webhook instead of the demo `console` state
- Replace the placeholder map box with a real embedded Google Map for the service area
- Swap the placeholder testimonial once you have a real one
