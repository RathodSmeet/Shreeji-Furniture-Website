# Shreeji Furniture website

Website for Shreeji Furniture: custom wooden furniture services, WhatsApp and email enquiries, and reviews that an admin approves before they appear. Nothing is sold online.

Built with Next.js, TypeScript and Tailwind CSS. The admin panel is Sanity Studio at `/studio`. The contact form emails through Web3Forms when `NEXT_PUBLIC_WEB3FORMS_KEY` is set in `.env.local`, and opens WhatsApp when it is not.

## Run it

Needs Node.js 22.21 or later.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Admin panel

Open `/studio` and sign in with a Sanity account that is a member of the project. The site's address
must be listed in sanity.io/manage under API, CORS origins, with credentials allowed.

- Room photos and services: once you publish the first one, your list replaces the built-in list, so add all of them.
- Reviews: add the client's review, confirm their consent and press Publish.
- Changes reach the website in about a minute.

## Build order

1. Setup
2. Header, footer and WhatsApp button
3. Home, services and contact pages
4. Sanity admin panel
5. Enquiry form and review approval
6. Testing
7. Launch on Netlify

Design: https://claude.ai/artifact/7nDD2Uyz4RdEQCtuscmxG2
