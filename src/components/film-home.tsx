"use client";

import { useMemo, useState } from "react";
import type { Film } from "@/content/film-types";
import { StarRating } from "@/components/star-rating";

const pageSize = 6;

export function FilmHome({ films, layout = "list" }: { films: Film[]; layout?: "list" | "grid" }) {
  const [genre, setGenre] = useState("All genres");
  const [year, setYear] = useState("All years");
  const [sort, setSort] = useState("Highest rated");
  const [sortChanged, setSortChanged] = useState(false);
  const [page, setPage] = useState(1);

  const availableGenres = [...new Set(films.map((film) => film.genre))].sort();
  const availableYears = [...new Set(films.map((film) => film.year))].sort((a, b) => b - a);
  const heroFilm = films.find((film) => film.featured) ?? films[0];
  const heroDescription = heroFilm?.synopsis || (heroFilm ? "No synopsis has been added yet." : "Publish a film in Sanity and mark it as Editor’s pick to feature it here.");
  const matchingFilms = useMemo(() => {
    const matches = films.filter((film) => (genre === "All genres" || film.genre === genre) && (year === "All years" || String(film.year) === year));
    // Preserve the chosen editorial order on first load. Apply the sort after a reader changes it.
    if (!sortChanged) {
      if (layout === "list") {
        const preferredOrder = ["the-quiet-harbor", "one-stop-away", "when-morning-comes"];
        return [...matches].sort((a, b) => {
          const ai = preferredOrder.indexOf(a.slug);
          const bi = preferredOrder.indexOf(b.slug);
          if (ai >= 0 || bi >= 0) return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
          return films.indexOf(a) - films.indexOf(b);
        });
      }
      return matches;
    }
    if (sort === "Highest rated") return matches.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
    if (sort === "Newest first") return matches.sort((a, b) => b.year - a.year);
    return matches.sort((a, b) => a.title.localeCompare(b.title));
  }, [films, genre, year, sort, sortChanged, layout]);

  const pageCount = Math.max(1, Math.ceil(matchingFilms.length / pageSize));
  const visibleFilms = matchingFilms.slice((page - 1) * pageSize, page * pageSize);

  function changeFilter(setter: (value: string) => void, value: string) {
    setter(value);
    setPage(1);
  }

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="/">Second Take</a>
          <nav aria-label="Primary"><ul><li><a href="#films">Films</a></li></ul></nav>
        </div>
      </header>
      <main className="page-shell" id="top">
        <section className="featured" aria-labelledby="featured-title">
          <div className="featured-copy">
            <p className="eyebrow">Editor’s pick</p>
            <h1 id="featured-title">{heroFilm?.title ?? "Films coming soon"}</h1>
            {heroFilm && <div className="featured-meta"><span>{heroFilm.year} · {heroFilm.genre}{heroFilm.runtimeMinutes ? ` · ${heroFilm.runtimeMinutes} min` : ""}</span><span className="meta-divider" aria-hidden="true"/><StarRating rating={heroFilm.rating} size="large"/></div>}
            <p className="featured-description">{heroDescription}</p>
            {heroFilm && <a className="primary-button" href={`/films/${heroFilm.slug}`}>Read reviews</a>}
          </div>
          <div className="featured-image">{heroFilm && <img src={heroFilm.image} alt={`${heroFilm.title} film still`} />}</div>
        </section>

        <section className={`film-directory${layout === "list" ? " film-directory--list" : ""}`} id="films" aria-labelledby="directory-title">
          <div className="directory-heading">
            <h2 id="directory-title">Discover films</h2>
            <div className="filter-bar">
              <label className="filter-field"><span>Genre</span><select value={genre} onChange={(event) => changeFilter(setGenre, event.target.value)}><option>All genres</option>{availableGenres.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className="filter-field"><span>Release year</span><select value={year} onChange={(event) => changeFilter(setYear, event.target.value)}><option>All years</option>{availableYears.map((item) => <option key={item}>{item}</option>)}</select></label>
              <label className="filter-field"><span>Sort</span><select value={sort} onChange={(event) => { setSortChanged(true); changeFilter(setSort, event.target.value); }}><option>Highest rated</option><option>Newest first</option><option>Title A–Z</option></select></label>
            </div>
          </div>

          {visibleFilms.length ? layout === "list" ? <div className="film-list">{visibleFilms.slice(0, 3).map((film) => <FilmListRow film={film} key={film.slug} />)}</div> : <div className="film-grid">{visibleFilms.map((film) => <FilmCard film={film} key={film.slug} />)}</div> : <p className="empty-state">{films.length ? "No films match those filters. Try another combination." : "No films have been published yet. Add a Film in Sanity and publish it to display it here."}</p>}

          {layout === "grid" && <div className="pagination-row">
            <p className="results-count">Showing {matchingFilms.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, matchingFilms.length)} of {matchingFilms.length} films</p>
            <nav className="pagination" aria-label="Film pages">
              <button className="page-control" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={page === 1}><span aria-hidden="true">←</span> Previous</button>
              {Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button aria-current={page === number ? "page" : undefined} className={`page-number${page === number ? " is-current" : ""}`} key={number} onClick={() => setPage(number)}>{number}</button>)}
              <button className="page-control" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={page === pageCount}>Next <span aria-hidden="true">→</span></button>
            </nav>
          </div>}
        </section>
      </main>
    </>
  );
}

function FilmListRow({ film }: { film: Film }) {
  return <a className="film-list-row" href={`/films/${film.slug}`}>
    <img className="film-list-image" src={film.image} alt="" loading="lazy" />
    <span className="film-list-copy"><span className={`film-list-title${film.featured ? " film-list-title--featured" : ""}`}>{film.title}</span><span className="film-list-meta">{film.year} · {film.genre}</span></span>
    <span className="film-list-rating"><StarRating rating={film.rating} /></span>
  </a>;
}

function FilmCard({ film }: { film: Film }) {
  return (
    <article className={`film-card${film.featured ? " film-card--featured" : ""}`}>
      <a className="card-poster" href={`/films/${film.slug}`} aria-label={`${film.title} — ${film.hasFullReview ? "read review" : "view note"}`}>
        <div className="poster-heading"><h3>{film.title}</h3><StarRating rating={film.rating}/></div>
        <div className="poster-frame"><img src={film.image} alt={`${film.title} film still`} loading="lazy" /></div>
      </a>
      <div className="card-details">
        <p className="card-meta">{film.year} · {film.genre}{film.runtimeMinutes ? ` · ${film.runtimeMinutes} min` : ""}</p>
        <a className={`card-link${film.hasFullReview && film.featured ? " card-link--underlined" : ""}`} href={`/films/${film.slug}`}>{film.hasFullReview ? "Read review" : "View note"}</a>
        <button aria-label={`More about ${film.title}`} className="more-button"><span/><span/><span/></button>
      </div>
    </article>
  );
}
