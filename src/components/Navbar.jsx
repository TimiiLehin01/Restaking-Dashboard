import React from "react";

export default function Navbar() {
  return (
    <header className="header">
      <div className="container navbar">
        <div className="brand">
          <div className="logo-mark">S</div>
          <div>
            <h1>Symbiotic</h1>
            <div className="muted">Restaking Simulator</div>
          </div>
        </div>

        <div className="nav-actions">
          <nav className="muted" aria-label="Main navigation">
            <a href="#flow" style={{ marginRight: 12 }}>
              Flow
            </a>
            <a href="#simulator" style={{ marginRight: 12 }}>
              Simulator
            </a>
            <a href="#vaults" style={{ marginRight: 12 }}>
              Vaults
            </a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </div>
    </header>
  );
}
