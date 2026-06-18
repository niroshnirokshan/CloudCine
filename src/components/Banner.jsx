import { useEffect, useState } from "react";
import { requests, IMG } from "../data/tmdb";

export default function Banner() {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function load() {
      const res = await fetch(requests.trending);
      const data = await res.json();
      const list = data.results || [];
      if (list.length > 0) {
        const random = list[Math.floor(Math.random() * list.length)];
        setMovie(random);
      }
    }
    load();
  }, []);

  const title = movie?.title || movie?.name || "CloudCine";
  const desc = movie?.overview
    ? movie.overview.length > 160
      ? movie.overview.slice(0, 160) + "..."
      : movie.overview
    : "Stream top picks, trending hits, and new releases — all in one place.";

  const bg = movie?.backdrop_path
    ? `url(${IMG}${movie.backdrop_path})`
    : movie?.poster_path
    ? `url(${IMG}${movie.poster_path})`
    : undefined;

  return (
    <header className="banner" style={bg ? { backgroundImage: bg } : undefined}>
      <div className="banner__content">
        <h1 className="banner__title">{title}</h1>
        <p className="banner__desc">{desc}</p>

        <div className="banner__buttons">
          <button className="btn">Play</button>
          <button className="btn btn--gray">More Info</button>
        </div>
      </div>

      <div className="banner__fade" />
    </header>
  );
}