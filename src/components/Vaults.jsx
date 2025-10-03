import React, { useState } from "react";

export default function Vaults({ vaults = [], onDeposit }) {
  return (
    <div id="vaults">
      {/* <h3 id="vaults-heading">Vault Explorer (demo)</h3> */}
      <div className="vault-list" role="list" aria-labelledby="vaults-heading">
        {vaults.map((v) => (
          <VaultItem key={v.id} vault={v} onDeposit={onDeposit} />
        ))}
      </div>
    </div>
  );
}

function VaultItem({ vault, onDeposit }) {
  const [open, setOpen] = useState(false);
  const [amt, setAmt] = useState(10000);

  const deposit = () => {
    const a = Number(amt);
    if (!a || a <= 0) return;
    if (onDeposit) onDeposit(a, "You", vault.id);
    setAmt(10000);
    setOpen(false);
  };

  return (
    <div className="vault-item" role="listitem">
      <div>
        <div style={{ fontWeight: 800 }}>{vault.name}</div>
        <div className="vault-meta">
          TVL: ${vault.tvl.toLocaleString()} • APY: {vault.apy}% • Ops:{" "}
          {vault.operators}
        </div>
      </div>

      <div className="vault-actions">
        <button
          onClick={() => setOpen((s) => !s)}
          className="btn.ghost"
          style={{ padding: "8px 10px", borderRadius: 8 }}
        >
          {open ? "Close" : "Deposit"}
        </button>
      </div>

      {open && (
        <div style={{ marginTop: 10, display: "flex", gap: 8 }}>
          <input
            type="number"
            value={amt}
            onChange={(e) => setAmt(e.target.value)}
            style={{ padding: 8, borderRadius: 8, border: "1px solid #e6f4ee" }}
          />
          <button onClick={deposit} className="btn">
            Deposit
          </button>
        </div>
      )}
    </div>
  );
}
