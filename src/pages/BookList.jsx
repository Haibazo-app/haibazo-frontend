import { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";
import "./BookList.css";

// Generate a consistent color for each book based on its id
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

export default function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    api
      .get("/books")
      .then((res) => setBooks(res.data))
      .finally(() => setLoading(false));
  }, []);

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="booklist-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Explore the Collection
          </div>
          <h1 className="hero-title">
            Discover Your Next
            <br />
            <span className="hero-accent">Great Read</span>
          </h1>
          <p className="hero-subtitle">
            Browse our curated library of books and share your thoughts with
            fellow readers.
          </p>

          {/* Search */}
          <div className="search-wrapper">
            <div className="search-bar">
              <svg
                className="search-icon"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                id="book-search"
                type="text"
                placeholder="Search books or authors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button
                  className="search-clear"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Floating decorative elements */}
        <div className="hero-orb hero-orb-1"></div>
        <div className="hero-orb hero-orb-2"></div>
        <div className="hero-orb hero-orb-3"></div>
      </section>

      {/* Stats Bar */}
      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-number">{books.length}</span>
          <span className="stat-label">Books</span>
        </div>
        <div className="stat-divider"></div>
        <div className="stat-item">
          <span className="stat-number">{filteredBooks.length}</span>
          <span className="stat-label">Showing</span>
        </div>
      </div>

      {/* Book Grid */}
      <div className="books-container">
        {loading ? (
          <div className="grid">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="card-skeleton">
                <div className="skeleton-cover"></div>
                <div className="skeleton-text skeleton-title"></div>
                <div className="skeleton-text skeleton-author"></div>
              </div>
            ))}
          </div>
        ) : filteredBooks.length > 0 ? (
          <div className="grid">
            {filteredBooks.map((book, index) => (
              <Link
                to={`/books/${book.id}`}
                key={book.id}
                className="card"
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                {/* Book Cover Art */}
                <div
                  className="card-cover"
                  style={{ background: getBookGradient(book.id) }}
                >
                  <div className="cover-pattern"></div>
                  <span className="cover-initials">
                    {getBookInitials(book.title)}
                  </span>
                  <div className="cover-decoration">
                    <div className="cover-line"></div>
                    <div className="cover-line"></div>
                    <div className="cover-line"></div>
                  </div>
                </div>

                {/* Card Content */}
                <div className="card-body">
                  <h2 className="card-title">{book.title}</h2>
                  <p className="card-author">
                    <svg
                      width="14"
                      height="14"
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
                </div>

                {/* Hover Arrow */}
                <div className="card-arrow">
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
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No books found</h3>
            <p>Try a different search term</p>
            <button className="empty-reset" onClick={() => setSearch("")}>
              Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
