# Sharray website (React + TypeScript + Node.js)

## Run it
Needs Node.js 22 or newer.

    npm install
    cp .env.example .env      # set ADMIN_TOKEN
    npm run dev               # open http://localhost:5173

## Production
    npm run build
    npm start                 # open http://localhost:3001

## Folders
- client/src/pages       one file per page
- client/src/components  header, footer, order wizard, videos
- client/src/ar.ts       Arabic text
- client/src/styles.css  all styling
- server/index.ts        order API
- shared/order.ts        plans, prices and options used by both sides

Page text and plan cards live in the page files. If you change a price, edit
Home.tsx, Pricing.tsx, components/wizardData.ts, OrderWizard.tsx (total) and shared/order.ts.

## Orders
Orders are saved to server/data/orders.jsonl. Read them with:

    curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3001/api/orders

## Before launch
- No money is taken. Connect a payment provider for that.
- Nobody is notified of new orders yet.
- Host on a server with a persistent disk, behind HTTPS. Move to a database if you run more than one server.
- Behind a reverse proxy, set Express "trust proxy" so the order limit sees real visitor addresses.
- Payment logos: add PNG files to client/public/images/pay/ (zaincash.png, fib.png, ...).

# Sharray-Marketing-Website
