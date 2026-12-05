import { FilmHome } from "@/components/film-home";
import { getFilms } from "@/content/get-films";

export default async function HomePage() {
  const films = await getFilms();
  return <FilmHome films={films} />;
}
