import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";
import SearchBar from "./SearchBar";

function Navbar() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSearch = () => {
    setIsSearchOpen((s) => !s);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-left">
          <div
            className="nav-logo"
            role="link"
            tabIndex={0}
            onClick={() => navigate("/")}
            onKeyDown={(e) => {
              if (e.key === "Enter") navigate("/");
            }}
          >
            <img src={logo} alt="Ezy Shopping Logo" className="logo" />
            <h2 className="brand-name">Ezy Shopping</h2>
          </div>
        </div>

        {/* Center: Search bar (will be toggled on mobile via .active) */}
        <div className={isSearchOpen ? "nav-center active" : "nav-center"}>
          <SearchBar />
        </div>

        {/* Right: search-toggle (visible on mobile/tablet only) */}
        <div className="nav-right">
          <button
  className="search-toggle"
  onClick={toggleSearch}
  aria-label={isSearchOpen ? "Close search" : "Open search"}
  aria-expanded={isSearchOpen}
  title="Search"
>
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <path d="m21 21-4.3-4.3"/>
  </svg>
</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
