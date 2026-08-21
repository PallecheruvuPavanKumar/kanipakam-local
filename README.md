# Kanipakam Local — Phase 1 MVP

A mobile-first local discovery web app for Kanipakam / PIN 517131.

## Phase 1

- Home page
- Search
- Categories
- Business listings
- Business details
- Call button
- WhatsApp button
- Google Maps directions
- Responsive mobile UI
- No backend
- No payment
- No login

## Run locally

Requirements:

- Node.js 20+ recommended
- npm

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Build

```bash
npm run build
```

## Important

The businesses in `src/data/businesses.ts` are **demo placeholders**. Do not publish the placeholder phone numbers or treat them as real businesses.

Before public launch:

1. Collect real business details.
2. Get permission from each business owner.
3. Verify phone/WhatsApp numbers.
4. Verify the Google Maps location.
5. Replace the demo records.
6. Add analytics.
7. Deploy to Vercel or Netlify.

## Next phase

After validating the MVP with real users, move business data to Supabase and add an admin panel.