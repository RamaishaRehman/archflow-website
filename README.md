# Archflow website

Company website for **Archflow AI Automations**: ready-made AI automation products and custom builds.

Built with Next.js (App Router), React, TypeScript, Tailwind CSS v4 and Framer Motion.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Editing content

All page copy lives in [`src/content/site.ts`](src/content/site.ts): the headline, products, services, process steps, About text, contact email, the Calendly demo link and social links. Edit the values there; the layout adapts.

- **Products:** each entry in `products` becomes a card. Media (images and videos) goes in `public/images` or `public/videos`, shown in a 3:2 frame.
- **Brand assets:** logo and banner are in `public/brand`; the favicon and app icons are in `src/app`.
- **Colours:** defined as theme tokens at the top of [`src/app/globals.css`](src/app/globals.css). The main brand colour is burgundy `#601A35`.

## Deploy

Import the repository into [Vercel](https://vercel.com/new); it deploys with the default Next.js settings.
