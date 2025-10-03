import React, { useState } from "react";

export default function Simulator({ onSimulate, defaultAmount = 10000 }) {
  const [amount, setAmount] = useState(defaultAmount);
  const [label, setLabel] = useState("You");

  const submit = (e) => {
    e.preventDefault();
    const a = Number(amount);
    if (!a || a <= 0) return;
    if (onSimulate) onSimulate(a, label, null);

    setAmount(defaultAmount);
  };

  return (
    <div id="simulator">
      <h3>Stake Simulator</h3>
      <form className="simulator-form" onSubmit={submit}>
        <div className="sim-row">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            aria-label="amount"
          />
          <button className="btn" type="submit">
            Simulate
          </button>
        </div>
        <div className="sim-row">
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            aria-label="label"
          />
        </div>
        <div className="muted">
          This is a local demo — it updates visualizer and activity feed.
        </div>
      </form>
    </div>
  );
}
