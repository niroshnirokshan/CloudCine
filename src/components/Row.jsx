import { useEffect, useState } from "react";
import { IMG } from "../data/tmdb";

export default function Row({ title, fetchUrl }) {
  const [movies, setMovies] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    async function load() {
      const res = await fetch(fetchUrl);
      const data = await res.json();
      setMovies(data.results || []);
    }
    load();
  }, [fetchUrl]);

  return (
    <section className="row">
      <h2 className="row__title">{title}</h2>

      <div className="row__posters">
        {movies.map((m) => (
          <div key={m.id} className="poster" onClick={() => setSelected(m)}>
            {m.poster_path ? (
              <img src={`${IMG}${m.poster_path}`} alt={m.title || m.name} />
            ) : (
              <div
                style={{
                  width: 160,
                  height: 240,
                  background: "#222",
                  borderRadius: 8,
                }}
              />
            )}
            <p className="poster__name">{m.title || m.name}</p>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div className="modal__card" onClick={(e) => e.stopPropagation()}>
            <h3 className="modal__title">{selected.title || selected.name}</h3>

            {selected.backdrop_path ? (
              <img src={`${IMG}${selected.backdrop_path}`} alt="Backdrop" />
            ) : selected.poster_path ? (
              <img src={`${IMG}${selected.poster_path}`} alt="Poster" />
            ) : null}

            <p className="modal__desc">
              {selected.overview || "No description available."}
            </p>

            <p className="modal__meta">
              ⭐ {selected.vote_average ? selected.vote_average.toFixed(1) : "N/A"}{" "}
              | 📅 {selected.release_date || selected.first_air_date || "N/A"}
            </p>

            <button className="btn btn--gray" onClick={() => setSelected(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}