import { createClient } from "@sanity/client";
import { sampleFilms, type Film } from "@/content/films";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export async function getFilms(): Promise<Film[]> {
  if (!projectId) return sampleFilms;

  const client = createClient({
    projectId,
    dataset,
    apiVersion: process.env.SANITY_API_VERSION || "2025-02-19",
    useCdn: !process.env.SANITY_API_READ_TOKEN,
    token: process.env.SANITY_API_READ_TOKEN,
  });

  const films = await client.fetch<Film[]>(`*[_type == "film"] | order(year desc) {
    "title": title,
    "slug": slug.current,
    year,
    genre,
    runtimeMinutes,
    rating,
    "image": poster.asset->url,
    hasFullReview,
    featured,
    synopsis,
    review { author, title, storyRating, performancesRating, visualsRating, body, spoilers }
  }`);

  return films.length ? films : sampleFilms;
}
