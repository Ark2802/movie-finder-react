import Tag from "./Tag";

const genre_data = {
  genres: [
    { id: 28, name: "Action" },
    { id: 12, name: "Adventure" },
    { id: 16, name: "Animation" },
    { id: 35, name: "Comedy" },
    { id: 80, name: "Crime" },
    { id: 99, name: "Documentary" },
    { id: 18, name: "Drama" },
    { id: 10751, name: "Family" },
    { id: 14, name: "Fantasy" },
    { id: 36, name: "History" },
    { id: 27, name: "Horror" },
    { id: 10402, name: "Music" },
    { id: 9648, name: "Mystery" },
    { id: 10749, name: "Romance" },
    { id: 878, name: "Science Fiction" },
    { id: 10770, name: "TV Movie" },
    { id: 53, name: "Thriller" },
    { id: 10752, name: "War" },
    { id: 37, name: "Western" },
  ],
};

export default function MovieCard({ src, alt, title, genre, year }) {
  const genreNames = genre_data.genres
    .filter((g) => genre.includes(g.id))
    .map((g) => g.name);

  return (
    <div className="movie-card">
      <img className="movie-poster" src={src} alt={alt} />
      <h1 className="movie-title">{title}</h1>
      <div className="genre-tags">
        {genreNames.map((name, index) => (
          <Tag key={index} label={name} color={"green"} />
        ))}
        <p color="green-year">{year}</p>
      </div>
    </div>
  );
}
