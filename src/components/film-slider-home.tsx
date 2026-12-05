"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Film } from "@/content/film-types";
import { StarRating } from "@/components/star-rating";

export function FilmSliderHome({ films }: { films: Film[] }) {
  const [genre, setGenre] = useState("All genres");
  const [year, setYear] = useState("All years");
  const [sort, setSort] = useState("Highest rated");
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(364);
  const stageRef = useRef<HTMLDivElement>(null);
  const hero = films.find((film) => film.featured) ?? films[0];
  const genres = [...new Set(films.map((film) => film.genre))].sort();
  const years = [...new Set(films.map((film) => film.year))].sort((a, b) => b - a);
  const visibleFilms = useMemo(() => {
    const items = films.filter((film) => (genre === "All genres" || film.genre === genre) && (year === "All years" || String(film.year) === year));
    if (sort === "Highest rated") items.sort((a, b) => (b.rating ?? -1) - (a.rating ?? -1));
    if (sort === "Newest first") items.sort((a, b) => b.year - a.year);
    if (sort === "Title A–Z") items.sort((a, b) => a.title.localeCompare(b.title));
    return items;
  }, [films, genre, year, sort]);
  const maxIndex = Math.max(0, visibleFilms.length - 3);
  const dotCount = Math.min(4, Math.max(1, maxIndex + 1));

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const card = stage.querySelector<HTMLElement>(".slider-card");
      if (!card) return;
      const gap = Number.parseFloat(getComputedStyle(stage.querySelector(".slider-track")!).columnGap) || 24;
      setStep(card.getBoundingClientRect().width + gap);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => observer.disconnect();
  }, [visibleFilms.length]);

  useEffect(() => {
    if (paused || visibleFilms.length < 2) return;
    const timer = window.setInterval(() => setActive((index) => index >= maxIndex ? 0 : index + 1), 3200);
    return () => window.clearInterval(timer);
  }, [paused, maxIndex, visibleFilms.length]);

  function updateFilter(setter: (value: string) => void, value: string) {
    setter(value);
    setActive(0);
  }

  return <>
    <header className="site-header"><div className="header-inner">
      <a className="wordmark" href="/">Second Take</a>
      <nav aria-label="Primary"><ul><li><a href="/">Films</a></li></ul></nav>
    </div></header>
    <main className="page-shell" id="top">
      <section className="featured" aria-labelledby="featured-title">
        <div className="featured-copy">
          <p className="eyebrow">Editor’s pick</p>
          <h1 id="featured-title">{hero?.title ?? "Films coming soon"}</h1>
          {hero && <div className="featured-meta"><span>{hero.year} · {hero.genre}{hero.runtimeMinutes ? ` · ${hero.runtimeMinutes} min` : ""}</span><span className="meta-divider" aria-hidden="true"/><StarRating rating={hero.rating} size="large"/></div>}
          <p className="featured-description">{hero?.synopsis || (hero ? "No synopsis has been added yet." : "Publish a film in Sanity and mark it as Editor’s pick to feature it here.")}</p>
          {hero && <a className="primary-button" href={`/films/${hero.slug}`}>Read reviews</a>}
        </div>
        <div className="featured-image">{hero && <img src={hero.image} alt={`${hero.title} film still`} />}</div>
      </section>
      <section className="film-directory slider-directory" id="films" aria-labelledby="directory-title">
        <div className="directory-heading">
          <div className="slider-heading"><h2 id="directory-title">Discover films</h2><p><span className="slider-subtitle-desktop">Auto-looping reel · Hover to pause</span><span className="slider-subtitle-mobile">Auto-looping reel · Use arrows to step</span></p></div>
          <div className="filter-bar">
            <label className="filter-field"><span>Genre</span><select value={genre} onChange={(e) => updateFilter(setGenre, e.target.value)}><option>All genres</option>{genres.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="filter-field"><span>Release year</span><select value={year} onChange={(e) => updateFilter(setYear, e.target.value)}><option>All years</option>{years.map((item) => <option key={item}>{item}</option>)}</select></label>
            <label className="filter-field"><span>Sort</span><select value={sort} onChange={(e) => updateFilter(setSort, e.target.value)}><option>Highest rated</option><option>Newest first</option><option>Title A–Z</option></select></label>
          </div>
        </div>
        <div className="slider-stage" ref={stageRef} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}>
          {visibleFilms.length > 0 ? <>
          <button className="slider-arrow slider-arrow--left slider-arrow--desktop" aria-label="Previous films" onClick={() => setActive((i) => i <= 0 ? maxIndex : i - 1)}>‹</button>
          <div className="slider-window"><div className="slider-track" style={{ transform: `translateX(-${active * step}px)` }}>
            {visibleFilms.map((film) => <article className={`film-card slider-card${film.featured ? " film-card--featured" : ""}`} key={film.slug}>
              <a className="card-poster" href={`/films/${film.slug}`} aria-label={`${film.title} — ${film.hasFullReview ? "read review" : "view note"}`}>
                <div className="poster-heading"><h3>{film.title}</h3><StarRating rating={film.rating}/></div>
                <div className="poster-frame"><img src={film.image} alt={`${film.title} film still`} loading="lazy" /></div>
              </a>
              <div className="card-details"><p className="card-meta">{film.year} · {film.genre}{film.runtimeMinutes ? ` · ${film.runtimeMinutes} min` : ""}</p><a className={`card-link${film.hasFullReview && film.featured ? " card-link--underlined" : ""}`} href={`/films/${film.slug}`}>{film.hasFullReview ? "Read review" : "View note"}</a><span className="more-dots" aria-hidden="true">⋮</span></div>
            </article>)}
          </div></div>
          <button className="slider-arrow slider-arrow--right slider-arrow--desktop" aria-label="Next films" onClick={() => setActive((i) => i >= maxIndex ? 0 : i + 1)}>›</button>
          </> : <p className="empty-state slider-empty">No films have been published yet. Add a Film in Sanity and publish it to display it here.</p>}
        </div>
        {visibleFilms.length > 0 && <div className="slider-bottom"><div className="slider-dots" role="tablist" aria-label="Choose film group">{Array.from({ length: dotCount }, (_, i) => {
          const destination = dotCount === 1 ? 0 : Math.round(i * maxIndex / (dotCount - 1));
          const activeDot = dotCount === 1 ? 0 : Math.round(active * (dotCount - 1) / (maxIndex || 1));
          return <button key={i} className={`slider-dot${i === activeDot ? " is-active" : ""}`} aria-label={`Go to film group ${i + 1}`} aria-selected={i === activeDot} onClick={() => setActive(destination)} />;
        })}</div><div className="slider-mobile-arrows"><button className="slider-arrow" aria-label="Previous films" onClick={() => setActive((i) => i <= 0 ? maxIndex : i - 1)}>‹</button><button className="slider-arrow" aria-label="Next films" onClick={() => setActive((i) => i >= maxIndex ? 0 : i + 1)}>›</button></div></div>}
      </section>
    </main>
  </>;
}
