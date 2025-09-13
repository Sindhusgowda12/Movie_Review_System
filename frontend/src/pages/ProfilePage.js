import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import API from '../api/api';

export default function ProfilePage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  useEffect(() => {
    API.get(`/users/${id}`).then(r=>setData(r.data)).catch(console.error);
  }, [id]);
  if (!data) return <div>Loading...</div>;
  return (
    <div className="container">
      <h1>{data.user.username}'s Profile</h1>
      <h2>Reviews</h2>
      <ul>
        {data.reviews.map(rv => <li key={rv._id}>{rv.movie.title} — {rv.rating}</li>)}
      </ul>
    </div>
  );
}
