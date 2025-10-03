import React, { useState } from "react";

const QAS = [
  {
    q: "What is restaking?",
    a: "Restaking lets staked assets be reused across protocols to provide shared security and yield.",
  },
  {
    q: "What are vaults?",
    a: "Vaults pool user deposits, set rules, and delegate to operators.",
  },
  {
    q: "Is this financial advice?",
    a: "No. This is a demo for educational purposes only.",
  },
];

export default function FAQ() {
  return (
    <div>
      <h3>Playbook & FAQ</h3>
      <div style={{ marginTop: 8 }}>
        {QAS.map((qa, i) => (
          <QA key={i} qa={qa} />
        ))}
      </div>
    </div>
  );
}

function QA({ qa }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ marginBottom: 8 }}>
      <button
        onClick={() => setOpen((s) => !s)}
        style={{
          width: "100%",
          textAlign: "left",
          padding: 8,
          borderRadius: 8,
          background: "#fbfffb",
          border: "1px solid #eef8f4",
          fontWeight: 700,
        }}
      >
        {qa.q}
      </button>
      {open && (
        <div
          style={{
            padding: 10,
            background: "white",
            borderRadius: 8,
            marginTop: 6,
            border: "1px solid #f0f6f4",
          }}
        >
          {qa.a}
        </div>
      )}
    </div>
  );
}
