import { useState, useEffect } from "react";

export function Focus({ gain }) {
  const [l, setL] = useState(1500),
    [r, setR] = useState(false);
  useEffect(() => {
    if (!r) return;
    const i = setInterval(() => setL((x) => x - 1), 1000);
    return () => clearInterval(i);
  }, [r]);
  useEffect(() => {
    if (l <= 0) {
      setR(false);
      setL(1500);
      gain(25, "Focus session complete");
    }
  }, [l]);
  return (
    <section className="cd" style={{ textAlign: "center" }}>
      <div className="lb">Focus</div>
      <div
        style={{
          position: "relative",
          width: 132,
          height: 132,
          margin: "20px auto 14px",
        }}
      >
        <svg
          width="132"
          height="132"
          viewBox="0 0 80 80"
          aria-hidden="true"
          style={{ transform: "rotate(-90deg)" }}
        >
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="rgba(255,255,255,.08)"
            strokeWidth="2"
          />
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="var(--mint)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="213.6"
            style={{
              strokeDashoffset: 213.6 * (l / 1500),
              transition: "stroke-dashoffset 1s linear",
            }}
          />
        </svg>
        <div className="ringn" style={{ fontSize: 30 }}>
          {String(Math.floor(l / 60)).padStart(2, "0")}:
          {String(l % 60).padStart(2, "0")}
        </div>
      </div>
      <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
        <button className="btn" onClick={() => setR(!r)}>
          {r ? "Pause" : "Start focus"}
        </button>
        <button
          className="chip"
          style={{ height: 44 }}
          onClick={() => {
            setR(false);
            setL(1500);
          }}
        >
          Reset
        </button>
      </div>
    </section>
  );
}
