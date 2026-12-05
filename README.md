# Second Take

A responsive home page for a small film review site, built with Next.js, React, TypeScript, and Sanity.

## Run locally

```sh
npm install
npm run dev
```

The home page uses local sample data until a Sanity project is connected. Add the values from `.env.example` to `.env.local` to read published film documents from Sanity. Film documents and their editor live at `/studio`; the schema is in `src/sanity/schemaTypes/film.ts`. The editor requires a valid Sanity project ID and a Sanity account authorized for that project.

The page supports genre, release year, and sort filters, plus pagination. Sample data includes 18 entries so the controls have enough content to demonstrate their states.
