import { useEffect, useState } from "react";
import MovieCard from "./MovieCard";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxNmMxNGIyOTkzNGQ0MDYwYzZlMjI5ODZhYjAyNWJkMSIsIm5iZiI6MTc1NDkxMTkwMy41MTcsInN1YiI6IjY4OTlkNDlmMTQ4MzVmODUyODVkMTNhNSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.U5jFfafm0bsqEFSpQo2ZndYwYaLfk25ImImwkKxBzTo",
  },
};

export default function SearchMovie() {
  const [results, setResults] = useState([]);
  const [popular, setPopular] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchMovies(signal, limit = 10) {
    try {
      setLoading(true);
      setError("");
      const url = `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        query
      )}&include_adult=false&language=en-US&page=1`;
      const res = await fetch(url, { ...options, signal });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      setResults(data.results.slice(0, limit));
    } catch (err) {
      if (err.name !== "AbortError") setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function fetchPopular(limit = 20) {
    try {
      const res = await fetch(
        "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
        options
      );
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      setPopular(data.results.slice(0, limit));
    } catch (err) {
      setError(err.message);
    }
  }

  // Fetch popular movies on initial load
  useEffect(() => {
    fetchPopular();
  }, []);

  // Search movies when query changes
  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => {
      searchMovies(controller.signal);
    }, 500);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  return (
    <div className="search-container">
      <label className="search-label">
        Search:
        <input
          className="search-input"
          type="text"
          placeholder="Type a movie title…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {loading && <span className="loader"></span>}
      </label>

      {error && <p className="error">{error}</p>}

      <ul className="movie-list">
        {(query ? results : popular).map((movie) => (
          <MovieCard
            key={movie.id}
            src={
              movie.poster_path
                ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
                : "https://upload.wikimedia.org/wikipedia/commons/6/65/No-Image-Placeholder.svg"
            }
            alt={movie.title}
            title={movie.title}
            genre={movie.genre_ids}
            year={movie.release_date}
          />
        ))}
      </ul>
    </div>
  );
}
