import { notFound } from "next/navigation";
import { FilmReviewPanel } from "@/components/film-review";
import { getFilms } from "@/content/get-films";

export default async function FilmDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const films = await getFilms();
  const film = films.find((item) => item.slug === slug);
  if (!film) notFound();

  const synopsis = film.synopsis || (film.featured
    ? "Returning home to a fading coastal town, a lighthouse keeper finds letters lost at sea."
    : `${film.title} is a ${film.year} ${film.genre.toLowerCase()} film.`);

  return <>
    <header className="site-header">
      <div className="header-inner">
        <a className="wordmark" href="/home">Second Take</a>
        <nav aria-label="Primary"><ul><li><a href="/home">Films</a></li></ul></nav>
      </div>
    </header>
    <main className="page-shell detail-page">
      <a className="detail-back" href="/home"><span aria-hidden="true">←</span> Back to films</a>
      <section className="detail-hero">
        <div className="detail-copy-head">
          <h1>{film.title}</h1>
          <p className="detail-meta">{film.year} · {film.genre}{film.runtimeMinutes ? ` · ${film.runtimeMinutes} min` : ""}</p>
          <p className="detail-synopsis">{synopsis}</p>
        </div>
        <div className="detail-image"><img src={film.image} alt={`${film.title} film still`} /></div>
      </section>
      <FilmReviewPanel review={film.review} rating={film.rating} />
    </main>
  </>;
}
