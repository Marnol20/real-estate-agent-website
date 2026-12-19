# Jaydel Gabuya — Real Estate Property Consultant Portfolio

A responsive, modern luxury real estate agent portfolio built with **React**, **Tailwind CSS**, **Vite**, and **Lucide Icons**, featuring **Kalea Heights by DMCI Homes** in Cebu City, Philippines.

## Running Locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Updating Placeholders & Official Content

All editable agent details, property specifications, unit placeholders, amenities, gallery captions, and contact channels live in a single file:

- `src/data/portfolioData.js`

### Replacing Images
Replace the illustrative placeholder images in `public/images/` with official photography (keeping the same filenames or updating paths in `src/data/portfolioData.js`):
- `hero-exterior.jpg` — Hero architectural banner
- `unit-1br.jpg`, `unit-2br.jpg`, `unit-3br.jpg` — Unit configuration visuals
- `amenity-pool.jpg`, `amenity-lounge.jpg` — Amenities & property gallery visuals
- Agent portrait: Add your official portrait (e.g., `public/images/jaydel-portrait.jpg`) and set `AGENT_INFO.profileImage = '/images/jaydel-portrait.jpg'`.

### Enabling Live Inquiry Form Delivery
By default, `CONTACT_CONFIG.formEndpoint` is empty (`''`). In this preview mode, the form validates all inputs and transparently informs visitors that no backend is connected yet, offering a one-click copy of their inquiry details.

To enable live delivery, set `CONTACT_CONFIG.formEndpoint` in `src/data/portfolioData.js` to a Formspree, Web3Forms, or custom API POST endpoint.

## Disclaimer
This is an independent personal real estate property consultant portfolio for Jaydel Gabuya and is not the official corporate website of DMCI Homes.
