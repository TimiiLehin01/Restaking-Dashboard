import React from "react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-left">
          <h2>Restaking Dashboard - Visualize & Simulate Shared Security</h2>
          <p>
            Play with a hands-on demo to see how assets flow from stakers to
            vaults, operators, and appchains. <br /> Great for builders,
            educators, and curious users.
          </p>
        </div>

        <div>
          <div
            style={{
              background: "linear-gradient(90deg,#12b884,#079fd6)",
              padding: 12,
              borderRadius: 10,
              color: "#00221a",
              fontWeight: 800,
              textAlign: "center",
              minWidth: 180,
            }}
          >
            Demo TVL
            <br />
            <strong style={{ fontSize: 18 }}>$120,000,000</strong>
            <div style={{ fontSize: 12, color: "#05372f" }}>
              Interactive demo
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
