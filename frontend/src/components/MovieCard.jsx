import React from "react";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img src={movie.posterUrl} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p>{movie.genre.join(", ")}</p>
      <p>Rating: {movie.averageRating.toFixed(1)}</p>
      <Link to={`/movies/${movie._id}`}>View Details</Link>
    </div>
  );
};

export default MovieCard;
