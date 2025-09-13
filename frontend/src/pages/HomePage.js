import React, { useEffect, useState } from 'react';
import API from '../api/api';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  useEffect(() => {
    API.get('/movies').then(res => setMovies(res.data.movies)).catch(console.error);
  }, []);
  return (
    <div className="container">
      <h1>Featured Movies</h1>
      <div className="grid">
        {movies.map(m => (
          <div key={m._id} className="card">
            <h3>{m.title} ({m.releaseYear || '—'})</h3>
            <p>Rating: {m.averageRating?.toFixed(1) || '—'}</p>
            <Link to={`/movie/${m._id}`}>View</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
