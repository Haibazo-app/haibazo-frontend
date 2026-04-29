import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import "./BookDetail.css";

const COVER_GRADIENTS = [
  ["#6c5ce7", "#a855f7"],
  ["#ec4899", "#f43f5e"],
  ["#0ea5e9", "#6366f1"],
  ["#10b981", "#14b8a6"],
  ["#f59e0b", "#ef4444"],
  ["#8b5cf6", "#ec4899"],
  ["#06b6d4", "#3b82f6"],
  ["#f97316", "#eab308"],
  ["#d946ef", "#6366f1"],
  ["#14b8a6", "#22d3ee"],
];

function getBookGradient(id) {
  const pair = COVER_GRADIENTS[id % COVER_GRADIENTS.length];
  return `linear-gradient(135deg, ${pair[0]}, ${pair[1]})`;
}

function getBookInitials(title) {
  return title
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

function StarRating({ rating, interactive = false, onChange }) {
  const [hover, setHover] = useState(0);
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className="star-rating">
      {stars.map((star) => (
        <button
          key={star}
          type="button"
          className={`star ${star <= (hover || rating) ? "star-active" : ""}`}
          onClick={() => interactive && onChange && onChange(star)}
          onMouseEnter={() => interactive && setHover(star)}
          onMouseLeave={() => interactive && setHover(0)}
          disabled={!interactive}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={star <= (hover || rating) ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        </button>
      ))}
    </div>
  );
}

function ReviewAvatar({ name }) {
  const initial = name ? name[0].toUpperCase() : "?";
  const colors = [
    "#6c5ce7",
    "#ec4899",
    "#0ea5e9",
    "#10b981",
    "#f59e0b",
    "#8b5cf6",
  ];
  const color = colors[name.charCodeAt(0) % colors.length];

  return (
    <div className="review-avatar" style={{ background: color }}>
      {initial}
    </div>
  );
}

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    reviewerName: "",
    rating: 5,
    comment: "",
  });

  useEffect(() => {
    api
      .get(`/books/${id}`)
      .then((res) => setBook(res.data))
      .finally(() => setLoading(false));
    fetchReviews();
  }, []);

  const fetchReviews = () => {
    api.get(`/books/${id}/reviews`).then((res) => setReviews(res.data));
  };

  const submit = (e) => {
    e.preventDefault();
    if (!form.reviewerName.trim() || !form.comment.trim()) return;
    setSubmitting(true);
    api.post(`/books/${id}/reviews`, form).then(() => {
      fetchReviews();
      setForm({ reviewerName: "", rating: 5, comment: "" });
      setSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    });
  };

  if (loading) {
    return (
      <div className="detail-page">
        <div className="detail-container">
          <div className="detail-skeleton">
            <div className="skel-cover"></div>
            <div className="skel-body">
              <div className="skel-line skel-line-lg"></div>
              <div className="skel-line skel-line-md"></div>
              <div className="skel-line skel-line-sm"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!book) return null;

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : "—";

  return (
    <div className="detail-page">
      {/* Back Navigation */}
      <div className="detail-container">
        <Link to="/" className="back-link">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Library
        </Link>

        {/* Book Hero Card */}
        <div className="book-hero">
          <div
            className="book-cover-art"
            style={{ background: getBookGradient(Number(id)) }}
          >
            <div className="cover-pattern-detail"></div>
            <span className="cover-initials-detail">
              {getBookInitials(book.title)}
            </span>
          </div>
          <div className="book-info">
            <h1 className="book-title">{book.title}</h1>
            <p className="book-author-detail">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
              {book.author}
            </p>
            <p className="book-description">{book.description}</p>

            {/* Meta Stats */}
            <div className="book-meta">
              <div className="meta-chip">
                <span className="meta-value">{avgRating}</span>
                <span className="meta-label">Avg Rating</span>
              </div>
              <div className="meta-chip">
                <span className="meta-value">{reviews.length}</span>
                <span className="meta-label">Reviews</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="reviews-section">
          <div className="section-header">
            <h2 className="section-title-detail">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Reader Reviews
            </h2>
            <span className="review-count">{reviews.length} reviews</span>
          </div>

          {reviews.length > 0 ? (
            <div className="reviews-list">
              {reviews.map((review, index) => (
                <div
                  key={review.id}
                  className="review-card"
                  style={{ animationDelay: `${index * 0.08}s` }}
                >
                  <div className="review-header">
                    <ReviewAvatar name={review.reviewerName} />
                    <div className="review-meta">
                      <h4 className="reviewer-name">{review.reviewerName}</h4>
                      <StarRating rating={review.rating} />
                    </div>
                    <span className="review-rating-badge">
                      {review.rating}/5
                    </span>
                  </div>
                  <p className="review-comment">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-reviews">
              <div className="no-reviews-icon">💬</div>
              <p>No reviews yet. Be the first to share your thoughts!</p>
            </div>
          )}
        </section>

        {/* Add Review Form */}
        <section className="form-section">
          <h2 className="section-title-detail">
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Write a Review
          </h2>

          {submitted && (
            <div className="success-banner">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Your review has been published!
            </div>
          )}

          <form className="review-form" onSubmit={submit}>
            <div className="form-group">
              <label htmlFor="reviewer-name" className="form-label">
                Your Name
              </label>
              <input
                id="reviewer-name"
                type="text"
                placeholder="Enter your name..."
                value={form.reviewerName}
                onChange={(e) =>
                  setForm({ ...form, reviewerName: e.target.value })
                }
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Rating</label>
              <StarRating
                rating={form.rating}
                interactive
                onChange={(val) => setForm({ ...form, rating: val })}
              />
            </div>

            <div className="form-group">
              <label htmlFor="review-comment" className="form-label">
                Your Thoughts
              </label>
              <textarea
                id="review-comment"
                rows="4"
                placeholder="Share your experience with this book..."
                value={form.comment}
                onChange={(e) =>
                  setForm({ ...form, comment: e.target.value })
                }
                required
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
              disabled={submitting}
            >
              {submitting ? (
                <span className="btn-loading">
                  <span className="spinner"></span>
                  Submitting...
                </span>
              ) : (
                <>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                  Publish Review
                </>
              )}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
