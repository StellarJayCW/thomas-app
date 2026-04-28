import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">⚖️</span>
          <div className="brand-text">
            <span className="brand-name">LegisLens</span>
            <span className="brand-tagline">Real bills. Real impact. Your voice.</span>
          </div>
        </Link>
        <nav className="navbar-nav">
          <Link to="/" className="nav-link">All Bills</Link>
        </nav>
      </div>
    </header>
  );
}
