import { useState, useEffect, useRef } from "react";
import {
  K,
  COLS,
  TT,
  NAV,
  I,
  dk,
  ago,
  uid,
  seed,
  load,
  total,
  lvl,
  cnt,
  streak,
  pct,
  route,
} from "./data";
import { Ic, Bar, Row, Mini } from "./components/ui";
import { Studio } from "./components/Studio";
import { Focus } from "./components/Focus";

export default function App() {
  const [s, setS] = useState(load),
    [page, setPage] = useState(route),
    [tool, setTool] = useState({ t: "pen", c: COLS[0], z: 4 }),
    [toast, setToast] = useState(""),
    [flt, setFlt] = useState("All"),
    [v, setV] = useState(""),
    [q, setQ] = useState(""),
    [pop, setPop] = useState(""),
    [hv, setHv] = useState(""),
    [gv, setGv] = useState(""),
    [rs, setRs] = useState(0);
  const tm = useRef(),
    sr = useRef();
  useEffect(() => {
    try {
      localStorage.setItem(K, JSON.stringify(s));
    } catch (e) {}
  }, [s]);
  useEffect(() => {
    const f = () => setPage(route());
    addEventListener("hashchange", f);
    const k = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        sr.current && sr.current.focus();
      }
    };
    addEventListener("keydown", k);
    return () => {
      removeEventListener("hashchange", f);
      removeEventListener("keydown", k);
    };
  }, []);
  const say = (m) => {
    setToast(m);
    clearTimeout(tm.current);
    tm.current = setTimeout(() => setToast(""), 2400);
  };
  const go = (p) => {
    location.hash = NAV.find((n) => n[0] === p)[2];
    setPop("");
    setQ("");
  };
  const commit = (n, m) => {
    setS(n);
    if (lvl(n) > lvl(s)) say("Level " + lvl(n) + " reached");
    else if (m) say(m);
  };
  const gain = (n, m) =>
    commit({ ...s, bonus: s.bonus + n }, "+" + n + " XP · " + m);
  const toggle = (id) => {
    const t = s.tasks.find((x) => x.id === id);
    commit(
      {
        ...s,
        tasks: s.tasks.map((x) =>
          x.id === id ? { ...x, done: x.done ? 0 : 1 } : x,
        ),
      },
      t.done ? "" : "+" + t.xp + " XP · " + t.t,
    );
  };
  const rm = (id) => setS({ ...s, tasks: s.tasks.filter((x) => x.id !== id) });
  const hab = (id, d) => {
    const k = dk(d);
    commit(
      {
        ...s,
        habits: s.habits.map((h) => {
          if (h.id !== id) return h;
          const l = { ...h.log };
          l[k] ? delete l[k] : (l[k] = 1);
          return { ...h, log: l };
        }),
      },
      "+10 XP · habit checked",
    );
  };
  const step = (gid, i) =>
    commit(
      {
        ...s,
        goals: s.goals.map((g) =>
          g.id === gid
            ? {
                ...g,
                steps: g.steps.map((x, j) =>
                  j === i ? { ...x, done: x.done ? 0 : 1 } : x,
                ),
              }
            : g,
        ),
      },
      "",
    );
  const sk = s.sketches.find((x) => x.id === s.cur) || s.sketches[0];
  const setStrokes = (st) =>
    setS({
      ...s,
      sketches: s.sketches.map((x) =>
        x.id === sk.id ? { ...x, strokes: st } : x,
      ),
    });
  const rename = (n) =>
    setS({
      ...s,
      sketches: s.sketches.map((x) => (x.id === sk.id ? { ...x, name: n } : x)),
    });
  const st = (k) => (f) => setS({ ...s, set: { ...s.set, [k]: f } });
  const xp = total(s),
    L = lvl(s),
    inL = xp % 200,
    sk_ = streak(s),
    open = s.tasks.filter((t) => t.grp === "Today" && !t.done).length;
  const H = new Date().getHours(),
    greet =
      H < 12 ? "Good morning" : H < 18 ? "Good afternoon" : "Good evening";
  const mon = ago((new Date().getDay() + 6) % 7),
    week = Array.from({ length: 7 }, (_, i) => {
      const d = new Date(mon);
      d.setDate(d.getDate() + i);
      return d;
    });
  const last7 = Array.from({ length: 7 }, (_, i) => ago(6 - i)),
    isT = (d) => dk(d) === dk(new Date());
  const nh = Math.max(1, s.habits.length);
  const notes = [
    open ? open + " tasks left today" : "Today’s tasks are all done",
    sk_ ? sk_ + "-day streak. Keep it going." : "A fresh start is waiting.",
    cnt(s, new Date()) < nh
      ? nh - cnt(s, new Date()) + " habits not checked yet"
      : "Every habit checked today",
  ];
  const ql = q.trim().toLowerCase(),
    res = ql
      ? [
          ...s.tasks.map((t) => [t.t, "Task", "tasks"]),
          ...s.habits.map((h) => [h.n, "Habit", "habits"]),
          ...s.goals.map((g) => [g.t, "Goal", "goals"]),
          ...s.sketches.map((x) => [x.name, "Sketch", "creative"]),
        ]
          .filter((r) => r[0].toLowerCase().includes(ql))
          .slice(0, 6)
      : [];
  const E = { eb: "", h: "", sub: "", hand: "" };
  const eb = {
    home: new Date().toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
    }),
    tasks: "Tasks",
    habits: "Habits",
    goals: "Goals",
    creative: "Creative Space",
    prefs: "Settings",
  }[page];
  const hd = {
    home: (
      <>
        {greet}, <em>{s.name}.</em>
      </>
    ),
    tasks: (
      <>
        Today’s <em>page.</em>
      </>
    ),
    habits: (
      <>
        Small things, <em>repeated.</em>
      </>
    ),
    goals: (
      <>
        Where this is <em>going.</em>
      </>
    ),
    creative: (
      <>
        Make <em>something.</em>
      </>
    ),
    prefs: (
      <>
        Make it <em>yours.</em>
      </>
    ),
  }[page];
  const sub = {
    home: "Nothing to prove today. Make one small thing, and let it count.",
    tasks: open
      ? open + " small things left. Finish one, and the day already counts."
      : "Everything for today is done. Rest well.",
    habits: "Streaks are a side effect. Showing up is the point.",
    goals: "Three things that matter this season. Everything else can wait.",
    creative: "No rules, no grid, no audience. Just you and the page.",
    prefs: "Quiet controls for a quiet space.",
  }[page];
  const studio = (
    <Studio
      sk={sk}
      setStrokes={setStrokes}
      rename={rename}
      tool={tool}
      setTool={setTool}
    />
  );
  const growth = (
    <section className="cd">
      <div className="lb">
        Growth<span>Level {L}</span>
      </div>
      <div className="gw">
        <div
          style={{ position: "relative", width: 84, height: 84, flex: "none" }}
        >
          <svg
            width="84"
            height="84"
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
              strokeWidth="3"
            />
            <circle
              cx="40"
              cy="40"
              r="34"
              fill="none"
              stroke="var(--mint)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="213.6"
              style={{
                strokeDashoffset: 213.6 * (1 - inL / 200),
                transition: "stroke-dashoffset 1s",
              }}
            />
          </svg>
          <div className="ringn">
            <div>
              {L}
              <small>LVL</small>
            </div>
          </div>
        </div>
        <div>
          <div style={{ fontFamily: "Fraunces,serif", fontSize: 21 }}>
            {TT[Math.min(TT.length - 1, Math.floor(L / 2))]}
          </div>
          {s.set.xp ? (
            <>
              <div style={{ fontSize: 13, color: "var(--mu)", marginTop: 4 }}>
                {inL} / 200 XP
              </div>
              <div style={{ fontSize: 12, color: "var(--mu)", marginTop: 2 }}>
                {200 - inL} to level {L + 1}
              </div>
            </>
          ) : null}
        </div>
      </div>
      <div className="sk2">
        <span>{sk_}-day streak</span>
        <span className="r">
          {last7.map((d) => (
            <i
              key={dk(d)}
              style={
                cnt(s, d)
                  ? null
                  : { background: "rgba(255,255,255,.1)", boxShadow: "none" }
              }
            ></i>
          ))}
        </span>
      </div>
      <div className="ach">
        <Ic d={I.star} />
        {sk_ >= 7
          ? "Seven-day streak unlocked"
          : "Reach a 7-day streak to unlock Night Owl"}
      </div>
    </section>
  );
  const body = {
    home: (
      <div className="gd">
        <div className="col">
          <section className="cd">
            <div className="lb">
              This week
              <span>
                {week[0].getDate()}–{week[6].getDate()}
              </span>
            </div>
            <div className="wk" style={{ marginTop: 16 }}>
              {week.map((d) => (
                <div key={dk(d)} className={"d" + (isT(d) ? " t" : "")}>
                  <div className="l">
                    {d
                      .toLocaleDateString("en-US", { weekday: "short" })
                      .toUpperCase()}
                  </div>
                  <div className="n">{d.getDate()}</div>
                  <div className="dots">
                    {Array.from({ length: Math.min(3, cnt(s, d)) }, (_, i) => (
                      <i key={i}></i>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="note">{open} things left today.</p>
          </section>
          <section className="cd" style={{ flex: 1 }}>
            <div className="lb">
              Today
              <span>
                {s.tasks.filter((t) => t.grp === "Today" && t.done).length} of{" "}
                {s.tasks.filter((t) => t.grp === "Today").length}
              </span>
            </div>
            <h2 className="h2">Small steps</h2>
            {s.tasks
              .filter((t) => t.grp === "Today")
              .slice(0, 5)
              .map((t) => (
                <Row key={t.id} t={t} toggle={toggle} />
              ))}
          </section>
        </div>
        {studio}
        <div className="col">
          {growth}
          <section className="cd">
            <div className="lb">Goals</div>
            {s.goals.map((g, i) => (
              <div className="gl" key={g.id}>
                <div className="r">
                  {g.t}
                  <span>{pct(g)}%</span>
                </div>
                <Bar p={pct(g)} d={0.5 + i * 0.2 + "s"} />
              </div>
            ))}
          </section>
          <section className="cd">
            <div className="lb">
              Last 7 days
              <span>{last7.reduce((a, d) => a + cnt(s, d), 0)} check-ins</span>
            </div>
            <div className="bars">
              {last7.map((d) => (
                <div key={dk(d)} className={isT(d) ? "now" : ""}>
                  <b
                    style={{
                      height: Math.max(8, (cnt(s, d) / nh) * 100) + "%",
                    }}
                  ></b>
                  {d.toLocaleDateString("en-US", { weekday: "narrow" })}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    ),
    tasks: (
      <div
        className="tg2"
        style={{ gridTemplateColumns: "minmax(0,1fr) 300px" }}
      >
        <section className="cd">
          <div className="chips">
            {["All", "Creative", "Work", "Body"].map((c) => (
              <button
                key={c}
                className={"chip" + (flt === c ? " on" : "")}
                onClick={() => setFlt(c)}
              >
                {c}
              </button>
            ))}
          </div>
          {["Today", "This week", "Someday"].map((g) => {
            const l = s.tasks.filter(
              (t) => t.grp === g && (flt === "All" || t.tag === flt),
            );
            return (
              <div key={g}>
                <div className="gh">{g}</div>
                {l.length ? (
                  l.map((t) => (
                    <Row key={t.id} t={t} toggle={toggle} rm={rm} full={1} />
                  ))
                ) : (
                  <div className="note">Nothing here. That's allowed.</div>
                )}
              </div>
            );
          })}
        </section>
        <div className="col">
          <Focus gain={gain} />
          <form
            className="cd"
            onSubmit={(e) => {
              e.preventDefault();
              if (!v.trim()) return;
              setS({
                ...s,
                tasks: [
                  ...s.tasks,
                  {
                    id: uid(),
                    t: v.trim(),
                    tag: flt === "All" ? "Creative" : flt,
                    xp: 20,
                    done: 0,
                    grp: "Today",
                  },
                ],
              });
              setV("");
            }}
          >
            <label className="lb" htmlFor="qa">
              Quick add
            </label>
            <input
              id="qa"
              className="fi"
              placeholder="What’s next? Press Enter"
              value={v}
              onChange={(e) => setV(e.target.value)}
            />
          </form>
        </div>
      </div>
    ),
    habits: (
      <div
        className="tg2"
        style={{ gridTemplateColumns: "minmax(0,1fr) 320px" }}
      >
        <section className="cd">
          <div className="lb">Last 7 days</div>
          <div style={{ height: 6 }}></div>
          {s.habits.map((h) => {
            const ks = Object.keys(h.log).length;
            return (
              <div className="hb" key={h.id}>
                <div className="nm">
                  {h.n}
                  <small>{ks} check-ins</small>
                </div>
                <div className="dy">
                  {last7.map((d) => {
                    const dn = h.log[dk(d)],
                      t = isT(d);
                    return (
                      <button
                        key={dk(d)}
                        className={dn && t ? "t" : dn ? "d" : t ? "n" : "m"}
                        aria-label={
                          h.n + ", " + d.toDateString() + (dn ? ", done" : "")
                        }
                        onClick={() => hab(h.id, d)}
                      >
                        <i>{dn ? <Ic d={I.check} /> : null}</i>
                        {d.toLocaleDateString("en-US", { weekday: "narrow" })}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          <form
            style={{ borderTop: "1px solid var(--ln)", paddingTop: 16 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (!hv.trim()) return;
              setS({
                ...s,
                habits: [...s.habits, { id: uid(), n: hv.trim(), log: {} }],
              });
              setHv("");
            }}
          >
            <label className="lb" htmlFor="nh">
              New habit
            </label>
            <input
              id="nh"
              className="fi"
              placeholder="Something small, repeated"
              value={hv}
              onChange={(e) => setHv(e.target.value)}
            />
          </form>
        </section>
        <div className="col">
          <section className="cd">
            <div className="lb">Consistency</div>
            <div className="gw">
              <div className="big">
                {Math.round(
                  (Array.from({ length: 30 }, (_, i) => cnt(s, ago(i))).reduce(
                    (a, b) => a + b,
                    0,
                  ) /
                    (30 * nh)) *
                    100,
                )}
                <span style={{ fontSize: 24, color: "var(--mu)" }}>%</span>
              </div>
              <div
                style={{ fontSize: 13, color: "var(--mu)", lineHeight: 1.5 }}
              >
                of check-ins kept in 30 days
              </div>
            </div>
            <div className="note">Current streak: {sk_} days</div>
          </section>
          <section className="cd" style={{ flex: 1 }}>
            <div className="lb">Last 12 weeks</div>
            <div className="hm">
              {Array.from({ length: 84 }, (_, i) => {
                const c = cnt(s, ago(83 - i)) / nh;
                return (
                  <i
                    key={i}
                    className={c > 0.7 ? "c" : c > 0.4 ? "b" : c > 0 ? "a" : ""}
                  ></i>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    ),
    goals: (
      <div
        className="tg2"
        style={{ gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)" }}
      >
        {s.goals[0] ? (
          <section className="cd">
            <div className="lb">
              Main goal<span>{s.goals[0].due}</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                margin: "10px 0 18px",
              }}
            >
              <h2 className="h2" style={{ fontSize: 32, margin: 0 }}>
                {s.goals[0].t}
              </h2>
              <div className="big" style={{ fontSize: 44 }}>
                {pct(s.goals[0])}%
              </div>
            </div>
            <Bar p={pct(s.goals[0])} />
            <div className="ms" style={{ marginTop: 28 }}>
              {s.goals[0].steps.map((x, i) => (
                <div
                  key={i}
                  className={
                    x.done
                      ? "k"
                      : i === 0 || s.goals[0].steps[i - 1].done
                        ? "n"
                        : ""
                  }
                >
                  <button
                    className="chip"
                    style={{
                      border: 0,
                      padding: 0,
                      color: "inherit",
                      fontSize: 15,
                    }}
                    aria-pressed={x.done ? "true" : "false"}
                    onClick={() => step(s.goals[0].id, i)}
                  >
                    {x.t}
                  </button>
                </div>
              ))}
            </div>
          </section>
        ) : (
          <section className="cd ghost">No goals yet.</section>
        )}
        <div className="col">
          {s.goals.slice(1).map((g) => (
            <section className="cd" key={g.id}>
              <div className="lb">
                {g.due}
                <span>{pct(g)}%</span>
              </div>
              <h2 className="h2" style={{ marginBottom: 14 }}>
                {g.t}
              </h2>
              <Bar p={pct(g)} />
              <div
                style={{
                  marginTop: 12,
                  display: "flex",
                  gap: 6,
                  flexWrap: "wrap",
                }}
              >
                {g.steps.map((x, i) => (
                  <button
                    key={i}
                    className={"chip" + (x.done ? " on" : "")}
                    aria-pressed={x.done ? "true" : "false"}
                    onClick={() => step(g.id, i)}
                  >
                    {x.t}
                  </button>
                ))}
              </div>
            </section>
          ))}
          <form
            className="cd ghost"
            style={{ flex: 1, minHeight: 120 }}
            onSubmit={(e) => {
              e.preventDefault();
              if (!gv.trim()) return;
              setS({
                ...s,
                goals: [
                  ...s.goals,
                  {
                    id: uid(),
                    t: gv.trim(),
                    due: "Someday",
                    steps: ["First step", "Halfway", "Finish line"].map(
                      (t) => ({ t, done: 0 }),
                    ),
                  },
                ],
              });
              setGv("");
            }}
          >
            <div style={{ width: "100%" }}>
              <label
                className="hand"
                htmlFor="ng"
                style={{
                  margin: 0,
                  justifyContent: "center",
                  transform: "rotate(-2deg)",
                }}
              >
                a new direction?
              </label>
              <input
                id="ng"
                className="fi"
                placeholder="Name a goal, press Enter"
                value={gv}
                onChange={(e) => setGv(e.target.value)}
              />
            </div>
          </form>
        </div>
      </div>
    ),
    creative: (
      <div
        className="tg2"
        style={{ gridTemplateColumns: "minmax(0,1fr) 260px" }}
      >
        {studio}
        <aside className="tray">
          <section className="cd">
            <div className="lb">
              Sketches
              <button
                className="chip"
                style={{ height: 28 }}
                onClick={() => {
                  const id = uid();
                  setS({
                    ...s,
                    cur: id,
                    sketches: [
                      { id, name: "Untitled sketch", strokes: [] },
                      ...s.sketches,
                    ],
                  });
                }}
              >
                New
              </button>
            </div>
            {s.sketches.map((x) => (
              <button
                key={x.id}
                className={"th" + (x.id === sk.id ? " on" : "")}
                onClick={() => setS({ ...s, cur: x.id })}
              >
                <Mini sk={x} />
                <div>
                  {x.name}
                  <small>{x.strokes.length} strokes</small>
                </div>
              </button>
            ))}
          </section>
          <section className="cd">
            <label className="lb" htmlFor="bs">
              Brush size
            </label>
            <input
              id="bs"
              type="range"
              min="1"
              max="12"
              value={tool.z}
              onChange={(e) => setTool({ ...tool, z: +e.target.value })}
              style={{
                width: "100%",
                marginTop: 14,
                accentColor: "var(--mint)",
              }}
            />
            <div className="lb" style={{ marginTop: 20 }}>
              Palette
            </div>
            <div className="acc" style={{ marginTop: 14 }}>
              {COLS.map((c) => (
                <button
                  key={c}
                  className={tool.c === c ? "sel" : ""}
                  aria-label={"Colour " + c}
                  style={{ background: c }}
                  onClick={() => setTool({ ...tool, t: "pen", c })}
                ></button>
              ))}
            </div>
          </section>
        </aside>
      </div>
    ),
    prefs: (
      <div
        className="tg2"
        style={{ gridTemplateColumns: "220px minmax(0,1fr)" }}
      >
        <nav className="sub2" aria-label="Settings sections">
          {["Profile", "Appearance", "Progress", "Data"].map((x, i) => (
            <button
              key={x}
              className={i === rs ? "on" : ""}
              onClick={() => {
                setRs(i);
                document
                  .getElementById("sec" + i)
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              {x}
            </button>
          ))}
        </nav>
        <div className="col">
          <section className="cd" id="sec0">
            <div className="lb">Profile</div>
            <div
              style={{
                display: "flex",
                gap: 18,
                alignItems: "flex-end",
                marginTop: 14,
              }}
            >
              <div
                className="av"
                style={{ width: 64, height: 64, fontSize: 26, flex: "none" }}
              >
                {(s.name[0] || "M").toUpperCase()}
              </div>
              <div style={{ flex: 1 }}>
                <label
                  htmlFor="dn"
                  style={{ fontSize: 13, color: "var(--mu)" }}
                >
                  Display name
                </label>
                <input
                  id="dn"
                  className="fi"
                  value={s.name}
                  onChange={(e) => setS({ ...s, name: e.target.value })}
                />
              </div>
            </div>
          </section>
          <section className="cd" id="sec1">
            <div className="lb">Appearance</div>
            <div className="sr" style={{ border: 0 }}>
              <div>
                Accent<small>Used sparingly, for focus points</small>
              </div>
              <div className="acc">
                {["#9be3c4", "#7fb4e8", "#e0c48a"].map((c) => (
                  <button
                    key={c}
                    className={s.set.accent === c ? "sel" : ""}
                    aria-label={"Accent " + c}
                    style={{ background: c }}
                    onClick={() => st("accent")(c)}
                  ></button>
                ))}
              </div>
            </div>
            {[
              ["glow", "Ambient glow", "Soft light behind the interface"],
              ["calm", "Reduce motion", "Calmer transitions and still strokes"],
            ].map(([k, a, b]) => (
              <div className="sr" key={k}>
                <div>
                  {a}
                  <small>{b}</small>
                </div>
                <button
                  className={"tgl" + (s.set[k] ? " on" : "")}
                  role="switch"
                  aria-checked={!!s.set[k]}
                  aria-label={a}
                  onClick={() => st(k)(s.set[k] ? 0 : 1)}
                ></button>
              </div>
            ))}
          </section>
          <section className="cd" id="sec2">
            <div className="lb">Progress</div>
            {[
              [
                "xp",
                "Show XP and levels",
                "Keep the progress quiet or hide the numbers",
              ],
              ["rem", "Daily gentle reminder", "One nudge each evening"],
            ].map(([k, a, b]) => (
              <div className="sr" key={k}>
                <div>
                  {a}
                  <small>{b}</small>
                </div>
                <button
                  className={"tgl" + (s.set[k] ? " on" : "")}
                  role="switch"
                  aria-checked={!!s.set[k]}
                  aria-label={a}
                  onClick={() => st(k)(s.set[k] ? 0 : 1)}
                ></button>
              </div>
            ))}
          </section>
          <section className="cd" id="sec3">
            <div className="lb">Data</div>
            <div className="sr" style={{ border: 0 }}>
              <div>
                Reset everything
                <small>
                  Stored only in this browser. This cannot be undone.
                </small>
              </div>
              <button
                className="btn"
                onClick={() => {
                  if (pop === "rst") {
                    setS(seed());
                    setPop("");
                    say("Fresh start");
                  } else setPop("rst");
                }}
              >
                {pop === "rst" ? "Tap again to confirm" : "Reset"}
              </button>
            </div>
          </section>
        </div>
      </div>
    ),
  }[page];
  return (
    <div
      className={
        "app" + (s.set.calm ? " calm" : "") + (s.set.glow ? "" : " flat")
      }
      style={{ "--mint": s.set.accent }}
    >
      <nav className="sb" aria-label="Main">
        <div className="logo">OFFDAY</div>
        <div className="pip"></div>
        <div className="nav">
          {NAV.slice(0, 5).map((n) => (
            <button
              key={n[0]}
              className={"nb" + (page === n[0] ? " on" : "")}
              aria-label={n[1]}
              aria-current={page === n[0] ? "page" : null}
              onClick={() => go(n[0])}
            >
              <Ic d={I[n[0]]} />
            </button>
          ))}
        </div>
        <div className="sp"></div>
        <button
          className={"nb" + (page === "prefs" ? " on" : "")}
          aria-label="Settings"
          onClick={() => go("prefs")}
        >
          <Ic d={I.prefs} />
        </button>
      </nav>
      <main className="mn">
        <header className="hd">
          <div className="search">
            <Ic d={I.search} />
            <input
              ref={sr}
              type="search"
              aria-label="Search your space"
              placeholder="Search your space"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <span className="kbd">Ctrl K</span>
            {ql ? (
              <div
                className="pop"
                style={{ left: 0, right: "auto", width: 340 }}
              >
                {res.length ? (
                  res.map((r, i) => (
                    <button
                      key={i}
                      onClick={() => go(r[2] === "tasks" ? "tasks" : r[2])}
                    >
                      {r[0]}
                      <small>{r[1]}</small>
                    </button>
                  ))
                ) : (
                  <div>No matches</div>
                )}
              </div>
            ) : null}
          </div>
          <div className="hr">
            <div className="pw">
              <button
                className="ib"
                aria-label="Notifications"
                aria-expanded={pop === "n"}
                onClick={() => setPop(pop === "n" ? "" : "n")}
              >
                <Ic d={I.bell} />
                {s.set.rem ? <span className="nd"></span> : null}
              </button>
              {pop === "n" ? (
                <div className="pop">
                  {notes.map((n, i) => (
                    <div key={i}>{n}</div>
                  ))}
                </div>
              ) : null}
            </div>
            <div className="av" role="img" aria-label="Profile">
              {(s.name[0] || "M").toUpperCase()}
            </div>
          </div>
        </header>
        <section className="gr">
          <div>
            <div className="eb">{eb}</div>
            <h1>{hd}</h1>
            <p className="sub">{sub}</p>
          </div>
          {page === "home" ? (
            <div className="hand">one small thing, then another</div>
          ) : null}
        </section>
        {body}
      </main>
      {toast ? (
        <div className="toast" role="status">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
