import React, { useState } from "react";
import API from "../api/api";

const ReviewForm = ({ movieId, onNewReview }) => {
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post(`/movies/${movieId}/reviews`, { rating, reviewText });
      onNewReview(res.data);
      setRating(5);
      setReviewText("");
    } catch (err) {
      console.error(err.response?.data?.message || err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>Rating:</label>
      <select value={rating} onChange={(e) => setRating(e.target.value)}>
        {[1, 2, 3, 4, 5].map((num) => (
          <option key={num} value={num}>{num}</option>
        ))}
      </select>
      <label>Review:</label>
      <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} />
      <button type="submit">Submit Review</button>
    </form>
  );
};

export default ReviewForm;
