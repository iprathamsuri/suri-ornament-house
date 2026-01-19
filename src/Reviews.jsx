import { useState } from "react";
import { FaStar } from "react-icons/fa";
import "./Reviews.css";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [showForm, setShowForm] = useState(false); // new state to toggle form

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    const newReview = {
      id: Date.now(),
      name,
      message,
      rating,
      date: new Date().toLocaleDateString(),
    };
    setReviews([newReview, ...reviews]);
    setName("");
    setMessage("");
    setRating(5);
    setShowForm(false); // hide form after submission
  };

  return (
    <div className="reviews-container">
      <div className="reviews-header">
        <div className="ratings-summary">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter((r) => r.rating === star).length;
            return (
              <div key={star} className="rating-bar">
                <span>{star} <FaStar color="#FFD700" /></span>
                <div className="bar-bg">
                  <div
                    className="bar-fill"
                    style={{ width: `${Math.min((count / reviews.length) * 100 || 0, 100)}%` }}
                  ></div>
                </div>
                <span>{count}</span>
              </div>
            );
          })}
        </div>
        <div className="reviews-text">
          <h2>Customer Ratings & Feedback</h2>
          <p>Share your experience with Suri Ornament House and help others choose the best jewellery.</p>
          <div className="reviews-buttons">
            <button
              className="btn-leave"
              onClick={() => setShowForm(!showForm)} // toggle form visibility
            >
              Leave Us Feedback
            </button>
            <button className="btn-read">Read Feedbacks</button>
          </div>
        </div>
      </div>

      {/* Review Form - only show if showForm is true */}
      {showForm && (
        <form className={`review-form ${showForm ? "show" : ""}`} onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <textarea
            placeholder="Write your review..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <div className="rating-select">
            <span>Rating:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                className="star"
                color={star <= rating ? "#FFD700" : "#ccc"}
                onClick={() => setRating(star)}
              />
            ))}
          </div>
          <button type="submit">Submit Review</button>
        </form>
      )}

      {/* Recent Reviews */}
      <h3>Recent Feedbacks</h3>
      <div className="reviews-list">
        {reviews.length === 0 && <p>No reviews yet. Be the first!</p>}
        {reviews.map((r) => (
          <div key={r.id} className="review-card">
            <div className="review-stars">
              {[...Array(r.rating)].map((_, i) => (
                <FaStar key={i} color="#FFD700" />
              ))}
            </div>
            <h4>{r.name}</h4>
            <span className="review-date">{r.date}</span>
            <p>{r.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
