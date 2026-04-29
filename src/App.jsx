import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import BookList from "./pages/BookList";
import BookDetail from "./pages/BookDetail";
import "./App.css";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">📖</span>
          <span className="brand-text">BookVault</span>
        </Link>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Library</Link>
          <a href="#" className="nav-link">Collections</a>
          <a href="#" className="nav-link">About</a>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <span className="brand-icon">📖</span>
          <span className="brand-text">BookVault</span>
        </div>
        <p className="footer-text">
          Crafted with passion for book lovers everywhere.
        </p>
        <div className="footer-links">
          <a href="#">Privacy</a>
          <span className="footer-dot">·</span>
          <a href="#">Terms</a>
          <span className="footer-dot">·</span>
          <a href="#">Contact</a>
        </div>
        <p className="footer-copy">© 2026 BookVault. All rights reserved.</p>
      </div>
    </footer>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetail />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
