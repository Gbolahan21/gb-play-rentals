# GB Play Rentals

A responsive game-rental storefront built with React, Vite, and Yarn. Customers can browse sample games, add them to a persistent cart, review rental and delivery charges plus the refundable 30% damage deposit, and send their order to WhatsApp.

## Requirements

- Node.js 18 or newer
- Yarn (Classic or modern)

## Install and run locally

```bash
yarn install
yarn dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Project structure

```text
src/
├── components/       # Small, reusable UI components
├── config/           # Business settings (WhatsApp, fees, currency)
├── data/             # Game catalogue/sample inventory
├── hooks/            # Cart state and order-total calculations
├── utils/            # Currency formatting and WhatsApp message builder
├── App.jsx           # App composition and page-level state
├── main.jsx          # React entry point
└── styles.css        # Global styles
```

## Configure before launch

1. Open `src/config/site.js` and verify the WhatsApp number. It must be the complete international number with country code, without `+`, spaces, or punctuation. The number currently entered from the project brief appears shorter than a complete Nigerian mobile number; confirm it before accepting orders.
2. Set `deliveryFee` to your actual delivery pricing. The current ₦2,000 is a sample flat fee.
3. Review the refundable deposit rate and wording. The current deposit is 30% of the games' rental subtotal.
4. Replace the sample games in `src/data/games.js` with your real inventory, prices, descriptions, and images.
5. Add your logo to `public/` and update the `Brand` component when you're ready.

## Build and preview

```bash
yarn build
yarn preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository named `gb-play-rentals`.
2. Confirm `base: '/gb-play-rentals/'` in `vite.config.js` matches the repository name.
3. Install dependencies and deploy:

```bash
yarn install
git init
git add .
git commit -m "Initial GB Play Rentals website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/gb-play-rentals.git
git push -u origin main
yarn deploy
```

4. In GitHub, open **Settings → Pages** and select the `gh-pages` branch and `/ (root)` folder if GitHub Pages does not select it automatically.

When moving to a custom domain later, update the Vite `base` to `'/'`, add the domain in GitHub Pages settings, configure the DNS records GitHub provides, then rebuild and deploy.

## Notes

- Cart contents are saved in the visitor's browser using local storage.
- WhatsApp checkout opens a pre-filled order message. The site does not process or collect card/bank payments.
- Availability, delivery details, deposit terms, and final payment should be confirmed with the customer on WhatsApp.
- This is a frontend-only starter. Do not put secret keys or private credentials in this repository.
