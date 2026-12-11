import { I } from "../data";

export const Ic = ({ d }) => (
  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
    {[].concat(d).map((p, i) => (
      <path key={i} d={p} />
    ))}
  </svg>
);
export const Bar = ({ p, d }) => (
  <div className="tr">
    <div
      className="fl"
      style={{ width: p + "%", animationDelay: d || ".5s" }}
    ></div>
  </div>
);
export const Row = ({ t, toggle, rm, full }) => (
  <div className="tk">
    <button
      className={"ck" + (t.done ? " on" : "")}
      aria-label={(t.done ? "Mark not done: " : "Mark done: ") + t.t}
      onClick={() => toggle(t.id)}
    >
      {t.done ? <Ic d={I.check} /> : null}
    </button>
    <span className={t.done ? "done" : ""}>{t.t}</span>
    {full ? <span className="tag">{t.tag}</span> : null}
    <span className="x" style={full ? { marginLeft: 0 } : null}>
      +{t.xp}
    </span>
    {full ? (
      <button
        className="rm"
        aria-label={"Remove " + t.t}
        onClick={() => rm(t.id)}
      >
        ×
      </button>
    ) : null}
  </div>
);
export const Mini = ({ sk }) => (
  <svg viewBox="0 0 1 .8" aria-hidden="true">
    {sk.strokes
      .filter((s) => !s.e)
      .map((s, i) => (
        <polyline
          key={i}
          points={s.p.map((q) => q.join(",")).join(" ")}
          fill="none"
          stroke={s.c}
          strokeWidth=".012"
          strokeLinecap="round"
        />
      ))}
  </svg>
);
