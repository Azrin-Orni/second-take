import { FilmSliderHome } from "@/components/film-slider-home";
import { getFilms } from "@/content/get-films";

export default async function SlidePage() {
  const films = await getFilms();
  return <FilmSliderHome films={films} />;
}
