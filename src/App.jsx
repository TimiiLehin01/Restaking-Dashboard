import React, { useCallback, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Simulator from "./components/Simulator";
import FlowVisualizer from "./components/FlowVisualizer";
import Vaults from "./components/Vaults";
import ActivityFeed from "./components/ActivityFeed";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import CountUp from "./utils/CountUp";

export default function App() {
  // Global demo state
  const [tvl, setTvl] = useState(120_000_000); // in USD
  const [apy, setApy] = useState(4.8);
  const [operators, setOperators] = useState(36);

  // Demo vaults: id, name, tvl, apy, operators
  const [vaults, setVaults] = useState([
    {
      id: "vault-1",
      name: "Vault Alpha",
      tvl: 48_000_000,
      apy: 4.8,
      operators: 10,
    },
    {
      id: "vault-2",
      name: "Vault Beta",
      tvl: 32_000_000,
      apy: 5.2,
      operators: 8,
    },
    {
      id: "vault-3",
      name: "Vault Gamma",
      tvl: 40_000_000,
      apy: 4.5,
      operators: 18,
    },
  ]);

  const [activity, setActivity] = useState([
    { id: Date.now() - 100000, text: "Demo: Vault Alpha created" },
    { id: Date.now() - 300000, text: "Demo: Operator X joined" },
  ]);

  // simTrigger increments to tell FlowVisualizer to animate
  const [simTrigger, setSimTrigger] = useState(0);

  // Central simulate handler (used by Simulator & Vaults deposits)
  const handleSimulateStake = useCallback(
    (amount, actor = "You", depositVaultId = null) => {
      const amt = Number(amount) || 0;
      if (amt <= 0) return;

      // update global TVL
      setTvl((t) => Math.round(t + amt));

      // small APY jitter for demo realism
      setApy((a) => +(a + (Math.random() * 0.12 - 0.06)).toFixed(2));

      // if depositing into a vault, update that vault's TVL
      if (depositVaultId) {
        setVaults((vs) =>
          vs.map((v) =>
            v.id === depositVaultId ? { ...v, tvl: Math.round(v.tvl + amt) } : v
          )
        );
      }

      // activity log
      setActivity((arr) => [
        {
          id: Date.now(),
          text: `${actor} staked $${amt.toLocaleString()}${
            depositVaultId ? ` → ${depositVaultId}` : ""
          }`,
        },
        ...arr.slice(0, 29),
      ]);

      // trigger flow animation
      setSimTrigger((s) => s + 1);
    },
    []
  );

  return (
    <div className="app-root">
      <Navbar />
      <main className="main">
        <Hero />

        <section className="container grid-area">
          {/* Left column: controls, stats, vaults */}
          <aside className="left-col">
            <div className="card stats-card">
              <div className="stats-row">
                <div>
                  <div className="label">Total Value Locked</div>
                  <div className="big">
                    <CountUp value={tvl} prefix="$" />
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="label">Demo APY</div>
                  <div className="big small">{apy}%</div>
                  <div className="muted">{operators} operators</div>
                </div>
              </div>
            </div>

            <div className="card">
              <Simulator
                onSimulate={handleSimulateStake}
                defaultAmount={10000}
              />
            </div>

            <div className="card">
              <h3>Vault Explorer (demo)</h3>
              <Vaults
                vaults={vaults}
                onDeposit={(amt, actor, vaultId) =>
                  handleSimulateStake(amt, actor, vaultId)
                }
              />
            </div>
          </aside>

          {/* Right column: visualizer & activity & FAQ */}
          <section className="right-col">
            <div className="card">
              <FlowVisualizer simTrigger={simTrigger} />
            </div>

            <div className="grid two-col">
              <div className="card">
                <ActivityFeed items={activity} />
              </div>
              <div className="card">
                <FAQ />
              </div>
            </div>
          </section>
        </section>
      </main>
      <Footer />
    </div>
  );
}
