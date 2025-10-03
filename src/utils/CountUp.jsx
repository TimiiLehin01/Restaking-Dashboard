import React, { useEffect, useRef, useState } from "react";

export default function CountUp({ value = 0, duration = 800, prefix = "" }) {
  const [display, setDisplay] = useState(Math.round(value));
  const rafRef = useRef(null);

  useEffect(() => {
    const start = performance.now();
    const initial = display;
    const target = Number(value);
    const tick = (t) => {
      const elapsed = t - start;
      const p = Math.min(1, elapsed / duration);
      const cur = Math.round(initial + (target - initial) * p);
      setDisplay(cur);
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value]);

  return (
    <span>
      {prefix}
      {display.toLocaleString()}
    </span>
  );
}
