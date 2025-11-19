import React from "react";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>Udemy</h2>

      <input
        type="text"
        className="search-input"
        placeholder="Search for anything"
      />

      <div className="nav-links">
        <span>Plans & Pricing </span>      
        <span> Udemy Business </span>
        <span> Teach on Udemy </span>
        <button id = "logIn"> Log in</button>
        <button id = "signUp"> Sign Up</button>

      </div>
    </nav>
  );
}