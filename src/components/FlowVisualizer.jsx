import React, { useEffect, useRef, useState } from "react";

export default function FlowVisualizer({ simTrigger = 0 }) {
  const svgRef = useRef(null);
  const pathEls = useRef([]);
  const tokenEls = useRef([]);
  const rafIds = useRef([]);
  const prev = useRef(simTrigger);
  const [tooltip, setTooltip] = useState({
    visible: false,
    x: 0,
    y: 0,
    text: "",
  });

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    pathEls.current = [
      svg.getElementById("p1"),
      svg.getElementById("p2"),
      svg.getElementById("p3"),
    ];
    tokenEls.current = [
      svg.getElementById("t0"),
      svg.getElementById("t1"),
      svg.getElementById("t2"),
    ];
    tokenEls.current.forEach((t) => {
      if (t) t.style.opacity = 0;
    });
    return () => rafIds.current.forEach((id) => cancelAnimationFrame(id));
  }, []);

  const easeOut = (t) => 1 - Math.pow(1 - t, 2);

  const animateToken = (token, path, duration = 900, delay = 0) => {
    if (!token || !path) return Promise.resolve();
    const length = path.getTotalLength();
    let start = null;
    token.style.opacity = 1;
    return new Promise((resolve) => {
      const step = (time) => {
        if (!start) start = time;
        const elapsed = time - start - delay;
        if (elapsed < 0) {
          rafIds.current.push(requestAnimationFrame(step));
          return;
        }
        const t = Math.min(1, elapsed / duration);
        const eased = easeOut(t);
        const pt = path.getPointAtLength(eased * length);
        token.setAttribute("cx", pt.x);
        token.setAttribute("cy", pt.y - 2);
        if (t < 1) rafIds.current.push(requestAnimationFrame(step));
        else {
          token.style.transition = "opacity 300ms ease";
          token.style.opacity = 0;
          setTimeout(() => {
            token.style.transition = "";
            resolve();
          }, 300);
        }
      };
      rafIds.current.push(requestAnimationFrame(step));
    });
  };

  const run = async () => {
    const [p1, p2, p3] = pathEls.current;
    const [t0, t1, t2] = tokenEls.current;
    if (!p1 || !p2 || !p3 || !t0 || !t1 || !t2) return;
    [t0, t1, t2].forEach((t) => {
      t.style.opacity = 0;
    });
    await Promise.all([
      animateToken(t0, p1, 1000, 0),
      animateToken(t1, p2, 1150, 150),
      animateToken(t2, p3, 1250, 300),
    ]);
  };

  useEffect(() => {
    if (simTrigger > prev.current) {
      prev.current = simTrigger;
      run();
    }
  }, [simTrigger]);

  const onEnter = (evt, text) => {
    const rect = svgRef.current.getBoundingClientRect();
    setTooltip({
      visible: true,
      x: evt.clientX - rect.left + 8,
      y: evt.clientY - rect.top + 8,
      text,
    });
  };
  const onMove = (evt) => {
    const rect = svgRef.current.getBoundingClientRect();
    setTooltip((t) => ({
      ...t,
      x: evt.clientX - rect.left + 8,
      y: evt.clientY - rect.top + 8,
    }));
  };
  const onLeave = () => setTooltip({ visible: false, x: 0, y: 0, text: "" });

  return (
    <div>
      <div className="flow-header">
        <h3>Interactive Flow Visualizer</h3>
        <div className="muted">
          Hover nodes, then simulate a stake to see tokens move.
        </div>
      </div>

      <div className="flow-canvas" aria-hidden={false}>
        <svg
          ref={svgRef}
          viewBox="0 0 900 260"
          className="flow-svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="gflow" x1="0" x2="1">
              <stop offset="0" stopColor="#12b884" />
              <stop offset="1" stopColor="#079fd6" />
            </linearGradient>
            <marker
              id="arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 z" fill="#12b884" />
            </marker>
          </defs>

          <g
            className="node"
            id="stakers"
            onMouseEnter={(e) => onEnter(e, "Stakers — users who lock assets")}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
          >
            <rect
              x="30"
              y="80"
              width="160"
              height="80"
              rx="14"
              className="node-rect"
            />
            <text x="110" y="130" textAnchor="middle" className="node-label">
              Stakers
            </text>
          </g>

          <g
            className="node"
            id="vaults"
            onMouseEnter={(e) =>
              onEnter(e, "Vaults — pooled collateral & rules")
            }
            onMouseMove={onMove}
            onMouseLeave={onLeave}
          >
            <rect
              x="250"
              y="50"
              width="180"
              height="140"
              rx="14"
              className="node-rect vault"
            />
            <text x="340" y="130" textAnchor="middle" className="node-label">
              Vaults
            </text>
          </g>

          <g
            className="node"
            id="operators"
            onMouseEnter={(e) =>
              onEnter(e, "Operators — infra teams running validators")
            }
            onMouseMove={onMove}
            onMouseLeave={onLeave}
          >
            <rect
              x="470"
              y="80"
              width="190"
              height="80"
              rx="14"
              className="node-rect"
            />
            <text x="565" y="130" textAnchor="middle" className="node-label">
              Operators
            </text>
          </g>

          <g
            className="node"
            id="networks"
            onMouseEnter={(e) =>
              onEnter(e, "Networks — appchains secured by restaked assets")
            }
            onMouseMove={onMove}
            onMouseLeave={onLeave}
          >
            <rect
              x="710"
              y="50"
              width="160"
              height="140"
              rx="14"
              className="node-rect network"
            />
            <text x="790" y="130" textAnchor="middle" className="node-label">
              Networks
            </text>
          </g>

          <path
            id="p1"
            d="M190 120 C230 120 250 120 250 120"
            className="flow-path"
            stroke="url(#gflow)"
            fill="none"
            markerEnd="url(#arrow)"
          />
          <path
            id="p2"
            d="M430 120 C460 120 470 120 470 120"
            className="flow-path"
            stroke="url(#gflow)"
            fill="none"
            markerEnd="url(#arrow)"
          />
          <path
            id="p3"
            d="M660 120 C700 120 710 120 710 120"
            className="flow-path"
            stroke="url(#gflow)"
            fill="none"
            markerEnd="url(#arrow)"
          />

          <circle
            id="t0"
            r="8"
            fill="#12b884"
            cx="-10"
            cy="-10"
            className="flow-token"
          />
          <circle
            id="t1"
            r="8"
            fill="#079fd6"
            cx="-10"
            cy="-10"
            className="flow-token"
          />
          <circle
            id="t2"
            r="8"
            fill="#00a36a"
            cx="-10"
            cy="-10"
            className="flow-token"
          />
        </svg>

        {tooltip.visible && (
          <div
            className="svg-tooltip"
            style={{ left: tooltip.x, top: tooltip.y }}
          >
            {tooltip.text}
          </div>
        )}
      </div>
    </div>
  );
}
