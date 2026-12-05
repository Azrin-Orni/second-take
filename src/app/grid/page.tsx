import { FilmHome } from "@/components/film-home";
import { getFilms } from "@/content/get-films";

export default async function GridPage() {
  const films = await getFilms();
  return <FilmHome films={films} layout="grid" />;
}
