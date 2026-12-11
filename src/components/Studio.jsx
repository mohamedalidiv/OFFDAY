import { useState, useEffect, useRef } from "react";
import { COLS, I } from "../data";
import { Ic } from "./ui";

export function Studio({ sk, setStrokes, rename, tool, setTool }) {
  const cv = useRef(),
    dr = useRef(null),
    [rd, setRd] = useState([]);
  const paint = () => {
    const c = cv.current;
    if (!c) return;
    const W = c.clientWidth,
      r = window.devicePixelRatio || 1;
    c.width = W * r;
    c.height = c.clientHeight * r;
    const x = c.getContext("2d");
    x.scale(r, r);
    x.lineCap = x.lineJoin = "round";
    sk.strokes.concat(dr.current ? [dr.current] : []).forEach((s) => {
      x.globalCompositeOperation = s.e ? "destination-out" : "source-over";
      x.strokeStyle = x.fillStyle = s.c;
      x.lineWidth = ((s.s * W) / 700) * (s.e ? 4 : 1);
      const p = s.p;
      x.beginPath();
      if (p.length < 2) {
        x.arc(p[0][0] * W, p[0][1] * W, x.lineWidth / 2, 0, 7);
        x.fill();
        return;
      }
      x.moveTo(p[0][0] * W, p[0][1] * W);
      for (let i = 1; i < p.length - 1; i++)
        x.quadraticCurveTo(
          p[i][0] * W,
          p[i][1] * W,
          ((p[i][0] + p[i + 1][0]) / 2) * W,
          ((p[i][1] + p[i + 1][1]) / 2) * W,
        );
      const l = p[p.length - 1];
      x.lineTo(l[0] * W, l[1] * W);
      x.stroke();
    });
  };
  useEffect(() => {
    setRd([]);
  }, [sk.id]);
  useEffect(paint);
  useEffect(() => {
    const o = new ResizeObserver(paint);
    o.observe(cv.current);
    return () => o.disconnect();
  }, [sk.strokes]);
  const pt = (e) => {
    const r = cv.current.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.width];
  };
  const undo = () => {
    if (sk.strokes.length) {
      setRd([...rd, sk.strokes[sk.strokes.length - 1]]);
      setStrokes(sk.strokes.slice(0, -1));
    }
  };
  const redo = () => {
    if (rd.length) {
      setStrokes([...sk.strokes, rd[rd.length - 1]]);
      setRd(rd.slice(0, -1));
    }
  };
  const key = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      e.shiftKey ? redo() : undo();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "y") {
      e.preventDefault();
      redo();
    }
  };
  const B = (n, l, on, f) => (
    <button
      className={on ? "on" : ""}
      aria-label={l}
      aria-pressed={on ? "true" : "false"}
      onClick={f}
    >
      <Ic d={I[n]} />
    </button>
  );
  return (
    <section
      className="cv"
      style={{ minHeight: 600 }}
      aria-label="Creative Space canvas"
      onKeyDown={key}
    >
      <canvas
        ref={cv}
        tabIndex="0"
        aria-label="Drawing canvas. Ctrl Z undoes."
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dr.current = {
            c: tool.c,
            s: tool.z,
            e: tool.t === "eraser" ? 1 : 0,
            p: [pt(e)],
          };
          paint();
        }}
        onPointerMove={(e) => {
          if (dr.current) {
            dr.current.p.push(pt(e));
            paint();
          }
        }}
        onPointerUp={() => {
          if (dr.current) {
            setStrokes([...sk.strokes, dr.current]);
            dr.current = null;
            setRd([]);
          }
        }}
      ></canvas>
      {sk.strokes.length ? null : (
        <div className="hint">draw anything. nobody's watching.</div>
      )}
      <div className="cvh">
        <div>
          <div className="eb">Canvas</div>
          <input
            className="tt"
            aria-label="Sketch name"
            value={sk.name}
            onChange={(e) => rename(e.target.value)}
          />
        </div>
        <div className="sv">
          <button
            className="chip"
            onClick={() => {
              setRd([]);
              setStrokes([]);
            }}
          >
            Clear
          </button>
          <i></i>Autosaved
        </div>
      </div>
      <div className="tb" role="toolbar" aria-label="Drawing tools">
        {B("pen", "Pen", tool.t === "pen", () =>
          setTool({ ...tool, t: "pen" }),
        )}
        {B("eraser", "Eraser", tool.t === "eraser", () =>
          setTool({ ...tool, t: "eraser" }),
        )}
        <span className="sep"></span>
        {COLS.slice(0, 3).map((c) => (
          <button
            key={c}
            className={"sw" + (tool.c === c && tool.t === "pen" ? " sel" : "")}
            aria-label={"Colour " + c}
            style={{ background: c }}
            onClick={() => setTool({ ...tool, t: "pen", c })}
          ></button>
        ))}
        <span className="sep"></span>
        {B("undo", "Undo", false, undo)}
        {B("redo", "Redo", false, redo)}
      </div>
    </section>
  );
}
