import React, { useEffect, useState, useContext } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/api';
import { AuthContext } from '../context/AuthContext';

export default function MoviePage() {
  const { id } = useParams();
  const { state } = useContext(AuthContext); // contains token and user after login
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loadingMovie, setLoadingMovie] = useState(true);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [error, setError] = useState(null);

  // Review form state
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState(null);

  // Watchlist
  const [inWatchlist, setInWatchlist] = useState(false);
  const [watchlistLoading, setWatchlistLoading] = useState(false);

  // Fetch movie details
  useEffect(() => {
    const fetchMovie = async () => {
      setLoadingMovie(true);
      try {
        const res = await API.get(`/movies/${id}`);
        setMovie(res.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load movie');
      } finally {
        setLoadingMovie(false);
      }
    };

    const fetchReviews = async () => {
      setLoadingReviews(true);
      try {
        const res = await API.get(`/movies/${id}/reviews`);
        setReviews(res.data);
      } catch (err) {
        // non-fatal
      } finally {
        setLoadingReviews(false);
      }
    };

    fetchMovie();
    fetchReviews();
  }, [id]);

  // Check if movie is in user's watchlist (if logged in)
  useEffect(() => {
    const checkWatchlist = async () => {
      if (!state?.user?.id || !state?.token) return setInWatchlist(false);
      setWatchlistLoading(true);
      try {
        const res = await API.get(`/users/${state.user.id}/watchlist`);
        const items = res.data || [];
        setInWatchlist(items.some(i => i.movie && i.movie._id === id));
      } catch (err) {
        // ignore error
      } finally {
        setWatchlistLoading(false);
      }
    };
    checkWatchlist();
  }, [state?.user, state?.token, id]);

  // Refresh reviews helper
  const refreshReviews = async () => {
    try {
      const r = await API.get(`/movies/${id}/reviews`);
      setReviews(r.data);
    } catch (err) {
      // ignore
    }
  };

  // Client validation and submit review
  const submitReview = async (e) => {
    e.preventDefault();
    setPostError(null);

    // Client-side validation
    if (!state?.token) {
      setPostError('You must be logged in to post a review.');
      return;
    }
    if (!rating || rating < 1 || rating > 5) {
      setPostError('Rating must be a number between 1 and 5.');
      return;
    }
    if (text && text.length > 1000) {
      setPostError('Review text must be less than 1000 characters.');
      return;
    }

    setPosting(true);
    try {
      // your backend expects { rating, text } (as we used earlier)
      await API.post(`/movies/${id}/reviews`, { rating: Number(rating), text });
      setText('');
      setRating(5);
      await refreshReviews();
    } catch (err) {
      setPostError(err.response?.data?.message || 'Failed to post review');
    } finally {
      setPosting(false);
    }
  };

  // Add to watchlist
  const addWatchlist = async () => {
    if (!state?.token) {
      alert('Please login to add movies to your watchlist.');
      return;
    }
    setWatchlistLoading(true);
    try {
      await API.post(`/users/${state.user.id}/watchlist`, { movieId: id });
      setInWatchlist(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add to watchlist');
    } finally {
      setWatchlistLoading(false);
    }
  };

  // Remove from watchlist
  const removeWatchlist = async () => {
    if (!state?.token) {
      alert('Please login to remove movies from your watchlist.');
      return;
    }
    setWatchlistLoading(true);
    try {
      await API.delete(`/users/${state.user.id}/watchlist/${id}`);
      setInWatchlist(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to remove from watchlist');
    } finally {
      setWatchlistLoading(false);
    }
  };

  if (loadingMovie) return <div className="container"><p>Loading movie...</p></div>;
  if (error) return <div className="container"><p style={{color: 'red'}}>{error}</p></div>;
  if (!movie) return <div className="container"><p>Movie not found.</p></div>;

  return (
    <div className="container">
      <div style={{display: 'flex', gap: '1.5rem', alignItems: 'flex-start'}}>
        <div style={{flex: '0 0 220px'}}>
          {movie.posterUrl ? <img src={movie.posterUrl} alt={movie.title} style={{width: '200px', borderRadius: 6}} /> : <div style={{width:200,height:300,background:'#ddd'}}/>}
        </div>
        <div style={{flex: 1}}>
          <h1>{movie.title} {movie.releaseYear ? `(${movie.releaseYear})` : ''}</h1>
          <p><strong>Director:</strong> {movie.director || '—'}</p>
          <p><strong>Cast:</strong> {movie.cast?.join(', ') || '—'}</p>
          <p><strong>Average Rating:</strong> {movie.averageRating ? movie.averageRating.toFixed(1) : '—'} ({movie.reviewCount || 0} reviews)</p>
          <p>{movie.synopsis}</p>

          {/* Watchlist button */}
          <div style={{marginTop: 12}}>
            {watchlistLoading ? (
              <button disabled>Updating...</button>
            ) : inWatchlist ? (
              <button onClick={removeWatchlist}>Remove from Watchlist</button>
            ) : (
              <button onClick={addWatchlist}>Add to Watchlist</button>
            )}
          </div>
        </div>
      </div>

      <hr style={{margin: '1.5rem 0'}} />

      {/* Review submission form */}
      <div>
        <h2>Write a review</h2>
        {state?.token ? (
          <form onSubmit={submitReview} style={{maxWidth: 700}}>
            <div style={{marginBottom: 8}}>
              <label style={{display: 'block'}}>Rating (stars)</label>
              <StarRatingInput value={rating} onChange={val => setRating(val)} disabled={posting} />
            </div>

            <div style={{marginBottom: 8}}>
              <label style={{display: 'block'}}>Your review</label>
              <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                rows={4}
                style={{width: '100%', padding: 8}}
                placeholder="Write a short review (optional, max 1000 characters)"
                maxLength={1000}
                disabled={posting}
              />
            </div>

            {postError && <div style={{color: 'red', marginBottom: 8}}>{postError}</div>}

            <div>
              <button type="submit" disabled={posting}>
                {posting ? 'Posting...' : 'Submit review'}
              </button>
            </div>
          </form>
        ) : (
          <p>Please <a href="/login">login</a> to post a review.</p>
        )}
      </div>

      <hr style={{margin: '1.5rem 0'}} />

      {/* Reviews list */}
      <div>
        <h2>Reviews</h2>
        {loadingReviews ? <p>Loading reviews...</p> : (
          reviews.length === 0 ? <p>No reviews yet.</p> : (
            <ul style={{listStyle: 'none', paddingLeft: 0}}>
              {reviews.map(rv => (
                <li key={rv._id} style={{borderBottom: '1px solid #eee', padding: '12px 0'}}>
                  <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <div><strong>{rv.user?.username || 'User'}</strong></div>
                    <div>{rv.rating}★</div>
                  </div>
                  <div style={{marginTop:6}}>{rv.text}</div>
                  <div style={{fontSize:12, color:'#666', marginTop:6}}>{new Date(rv.createdAt).toLocaleString()}</div>
                </li>
              ))}
            </ul>
          )
        )}
      </div>
    </div>
  );
}

/* Small star rating input component */
function StarRatingInput({ value = 5, onChange, disabled = false }) {
  const [hover, setHover] = useState(0);
  const stars = [1,2,3,4,5];
  return (
    <div style={{display:'flex', gap:8, alignItems:'center'}}>
      <div>
        {stars.map(s => (
          <span
            key={s}
            onMouseEnter={() => !disabled && setHover(s)}
            onMouseLeave={() => !disabled && setHover(0)}
            onClick={() => !disabled && onChange(s)}
            style={{
              cursor: disabled ? 'default' : 'pointer',
              fontSize: 22,
              color: (hover || value) >= s ? '#f5b301' : '#ddd',
              marginRight: 4
            }}
            aria-hidden
          >
            ★
          </span>
        ))}
      </div>
      <div style={{fontSize: 14, color: '#333'}}>{value} / 5</div>
    </div>
  );
}

// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import API from '../api/api';

// export default function MoviePage() {
//   const { id } = useParams();
//   const [movie, setMovie] = useState(null);
//   const [reviews, setReviews] = useState([]);
//   useEffect(() => {
//     API.get(`/movies/${id}`).then(r => setMovie(r.data)).catch(console.error);
//     API.get(`/movies/${id}/reviews`).then(r => setReviews(r.data)).catch(console.error);
//   }, [id]);

//   if (!movie) return <div>Loading...</div>;
//   return (
//     <div className="container">
//       <h1>{movie.title} ({movie.releaseYear || '—'})</h1>
//       <p>{movie.synopsis}</p>
//       <h2>Reviews</h2>
//       {reviews.length === 0 && <p>No reviews yet.</p>}
//       <ul>
//         {reviews.map(rv => (
//           <li key={rv._id}><strong>{rv.user.username}</strong>: {rv.rating} — {rv.text}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// // inside MoviePage.js (after reviews load)
// const [rating, setRating] = useState(5);
// const [text, setText] = useState('');
// const { state } = useContext(AuthContext); // token stored on login

// const submitReview = async (e) => {
//   e.preventDefault();
//   try {
//     await API.post(`/movies/${id}/reviews`, { rating, text });
//     // refetch reviews
//     const r = await API.get(`/movies/${id}/reviews`);
//     setReviews(r.data);
//     setRating(5); setText('');
//   } catch (err) {
//     alert(err.response?.data?.message || 'Failed to post review');
//   }
// };

// // JSX form
// {state.token ? (
//   <form onSubmit={submitReview}>
//     <label>Rating (1-5)</label>
//     <input type="number" min="1" max="5" value={rating} onChange={e=>setRating(e.target.value)} />
//     <label>Review</label>
//     <textarea value={text} onChange={e=>setText(e.target.value)} />
//     <button type="submit">Submit Review</button>
//   </form>
// ) : <p>Please <a href="/login">login</a> to post a review.</p>}
