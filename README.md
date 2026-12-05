# Second Take

A responsive film review site built with Next.js, React, TypeScript, and Sanity. Film content comes from the connected Sanity dataset; the app does not use local sample films.

## Live site

- [Home](https://second-take-nine.vercel.app/home)
- [Grid view](https://second-take-nine.vercel.app/grid)
- [Slide view](https://second-take-nine.vercel.app/slide)
- [Sanity Studio](https://second-take-nine.vercel.app/studio) (sign-in required)

The [site root](https://second-take-nine.vercel.app/) redirects to Home.

## Run locally

```sh
npm install
npm run dev
```

Create `.env.local` from `.env.example` and set the Sanity project ID and dataset. The local Sanity Studio is available at `http://localhost:3000/studio`; your Sanity account must have access to the project to edit and publish films.

## Content behavior

Sanity is the only source of film content. The film schema is in `src/sanity/schemaTypes/film.ts`, and the app fetches published film documents in `src/content/get-films.ts`.

- If the dataset has no published films, Home, Grid, and Slide show an empty-state message. They do not restore sample films.
- If a film is saved only as a draft, it is not shown on the public site; publish it in Studio to make it appear.
- If you delete all films from Sanity, the public pages show the empty state. Film detail URLs no longer resolve and show a not-found page.
- Home shows up to three films in its list. Grid and Slide show the published collection with filters and sorting; Grid also has pagination.
- Mark a film as **Editor’s pick** in Sanity to use it in the featured area. If no film is marked, the first film returned by Sanity is featured.

## Sanity connection

Set these values in `.env.local` for local development and in the Vercel project’s environment variables for deployment:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_VERSION=2025-02-19
```

For a public dataset, no API read token is needed. Do not commit `.env.local`; it is ignored by Git. Add the local and deployed site origins to the Sanity project’s CORS settings so the embedded Studio can authenticate.
