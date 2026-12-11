const K = "offday.v1",
  COLS = ["#9be3c4", "#3f8f6f", "#e8ece9", "#d9c9a3"],
  TT = [
    "Seed",
    "Sketcher",
    "Maker",
    "Builder",
    "Artisan",
    "Creator",
    "Visionary",
  ];
const NAV = [
  ["home", "Home", ""],
  ["tasks", "Tasks", "tasks"],
  ["habits", "Habits", "habits"],
  ["goals", "Goals", "goals"],
  ["creative", "Creative Space", "creative"],
  ["prefs", "Settings", "preferences"],
];
const I = {
  home: "M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z",
  tasks: [
    "M9 4h6a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5z",
    "M8.5 12.5l2.5 2.5 4.5-5",
  ],
  habits: "M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4",
  goals: [
    "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z",
    "M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z",
  ],
  creative: "M3 15c3-8 5-8 6-2s3 6 6-1 4-4 6-1",
  prefs:
    "M4 7h10M18 7h2M4 17h2M10 17h10M16 5a2 2 0 1 0 0 4a2 2 0 1 0 0-4zM8 15a2 2 0 1 0 0 4a2 2 0 1 0 0-4z",
  search: "M11 5a6 6 0 1 0 0 12a6 6 0 1 0 0-12zM20 20l-4-4",
  bell: "M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 21h4",
  pen: "M4 20l4-1 11-11a2.1 2.1 0 0 0-3-3L5 16zM14 6l3 3",
  eraser: "M4 15l8-8a2 2 0 0 1 3 0l4 4a2 2 0 0 1 0 3l-5 5H9zM8 11l5 5",
  undo: "M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3",
  redo: "M15 14l5-5-5-5M20 9H10a6 6 0 0 0 0 12h3",
  check: "M5 12.5l4.5 4.5L19 7.5",
  star: "M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z",
};
const dk = (d) =>
  d.getFullYear() +
  "-" +
  String(d.getMonth() + 1).padStart(2, "0") +
  "-" +
  String(d.getDate()).padStart(2, "0");
const ago = (n) => {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d;
};
const uid = () => Math.random().toString(36).slice(2, 9);
const rnd = (a) => (Math.random() - 0.5) * a;
const poly = (pts, w = 0.004, k = 6) => {
  const o = [pts[0]];
  for (let i = 1; i < pts.length; i++)
    for (let j = 1; j <= k; j++) {
      const q = pts[i - 1],
        p = pts[i];
      o.push([
        q[0] + ((p[0] - q[0]) * j) / k + rnd(w),
        q[1] + ((p[1] - q[1]) * j) / k + rnd(w),
      ]);
    }
  return o;
};
const circ = (cx, cy, r, f) =>
  Array.from({ length: 44 }, (_, i) => {
    const a = (i / 40) * 6.283,
      q = f ? f(a) : r;
    return [
      cx + Math.cos(a) * q + rnd(0.005),
      cy + Math.sin(a) * q + rnd(0.005),
    ];
  });
const stk = (p, c, s) => ({ c: c || COLS[0], s: s || 2.4, e: 0, p });
const seedStrokes = () => {
  const star = [];
  for (let i = 0; i <= 10; i++) {
    const a = -1.57 + i * 0.628,
      r = i % 2 ? 0.028 : 0.06;
    star.push([0.84 + Math.cos(a) * r, 0.26 + Math.sin(a) * r]);
  }
  return [
    stk(
      poly(
        [
          [0.08, 0.2],
          [0.3, 0.21],
          [0.5, 0.205],
        ],
        0.004,
        8,
      ),
      COLS[0],
      2,
    ),
    stk(poly(star, 0.003, 4)),
    stk(
      Array.from({ length: 90 }, (_, i) => [
        0.17 + Math.cos(i * 0.22) * (0.004 + i * 0.00068) + rnd(0.004),
        0.42 + Math.sin(i * 0.22) * (0.004 + i * 0.00068) + rnd(0.004),
      ]),
      COLS[0],
      2.2,
    ),
    stk(
      poly([
        [0.1, 0.72],
        [0.2, 0.56],
        [0.26, 0.64],
        [0.35, 0.5],
        [0.47, 0.74],
      ]),
      COLS[2],
      2,
    ),
    stk(circ(0.58, 0.52, 0.036)),
    stk(
      poly(
        [
          [0.58, 0.44],
          [0.58, 0.41],
        ],
        0.002,
        3,
      ),
      COLS[0],
      2,
    ),
    stk(
      poly(
        [
          [0.65, 0.47],
          [0.67, 0.45],
        ],
        0.002,
        3,
      ),
      COLS[0],
      2,
    ),
    stk(
      poly(
        [
          [0.65, 0.53],
          [0.69, 0.53],
        ],
        0.002,
        3,
      ),
      COLS[0],
      2,
    ),
    stk(
      circ(0.8, 0.68, 0, (a) => 0.085 + 0.014 * Math.sin(3 * a)),
      COLS[1],
    ),
    stk(
      poly([
        [0.68, 0.38],
        [0.74, 0.4],
        [0.78, 0.46],
        [0.8, 0.52],
      ]),
      COLS[0],
      2,
    ),
    stk(
      poly(
        [
          [0.77, 0.49],
          [0.8, 0.53],
          [0.82, 0.49],
        ],
        0.002,
        3,
      ),
      COLS[0],
      2,
    ),
    stk(
      poly(
        [
          [0.93, 0.15],
          [0.93, 0.19],
        ],
        0.001,
        3,
      ),
      COLS[2],
      1.6,
    ),
    stk(
      poly(
        [
          [0.91, 0.17],
          [0.95, 0.17],
        ],
        0.001,
        3,
      ),
      COLS[2],
      1.6,
    ),
    stk(
      Array.from({ length: 40 }, (_, i) => [
        0.3 + i * 0.0045 * 1.9,
        0.8 + Math.sin(i * 0.4) * 0.018,
      ]),
      COLS[0],
      2.4,
    ),
  ];
};
const seed = () => {
  const log = (p) => {
    const o = {};
    p.split("").forEach((c, i) => {
      if (c === "d") o[dk(ago(6 - i))] = 1;
    });
    return o;
  };
  const T = (t, tag, xp, grp, done) => ({
    id: uid(),
    t,
    tag,
    xp,
    grp,
    done: done ? 1 : 0,
  });
  return {
    name: "Mohamed",
    base: 700,
    bonus: 0,
    tasks: [
      T("Write 200 words", "Creative", 20, "Today", 1),
      T("Sketch a cover idea", "Creative", 30, "Today"),
      T("Ship the nav component", "Work", 40, "Today"),
      T("20 minutes of movement", "Body", 15, "Today"),
      T("Outline the next chapter", "Creative", 25, "This week"),
      T("Refine the portfolio case study", "Work", 40, "This week"),
      T("Record a rough demo", "Creative", 30, "Someday"),
    ],
    habits: [
      ["Morning pages", "dddddd"],
      ["Move 20 minutes", "mmdddd"],
      ["Sketch something", "ddmddd"],
      ["Read before bed", "mmmddd"],
      ["Phone-free first hour", "mmdmdd"],
    ].map(([n, p]) => ({ id: uid(), n, log: log(p) })),
    goals: [
      [
        "Finish the first draft",
        "March",
        [
          "Outline complete",
          "Chapters 1 to 6",
          "Chapters 7 to 12",
          "First read-through",
        ],
        2,
      ],
      [
        "Ship portfolio v2",
        "January",
        ["Case study layout", "Write the copy", "Publish"],
        1,
      ],
      [
        "Move four times a week",
        "Weekly",
        ["Session 1", "Session 2", "Session 3", "Session 4"],
        3,
      ],
    ].map(([t, due, st, d]) => ({
      id: uid(),
      t,
      due,
      steps: st.map((x, i) => ({ t: x, done: i < d ? 1 : 0 })),
    })),
    sketches: [{ id: "s1", name: "Untitled sketch", strokes: seedStrokes() }],
    cur: "s1",
    set: { glow: 1, calm: 0, xp: 1, rem: 1, accent: COLS[0] },
  };
};
const load = () => {
  try {
    const v = JSON.parse(localStorage.getItem(K));
    if (v && v.tasks) return v;
  } catch (e) {}
  return seed();
};
const total = (s) =>
  s.base +
  s.bonus +
  s.tasks.reduce((a, t) => a + (t.done ? t.xp : 0), 0) +
  10 * s.habits.reduce((a, h) => a + Object.keys(h.log).length, 0);
const lvl = (s) => Math.floor(total(s) / 200) + 1;
const cnt = (s, d) => s.habits.filter((h) => h.log[dk(d)]).length;
const streak = (s, from = 0) => {
  let n = 0,
    i = cnt(s, ago(0)) ? 0 : 1;
  while (i < 400 && cnt(s, ago(i))) {
    n++;
    i++;
  }
  return n;
};
const pct = (g) =>
  Math.round((g.steps.filter((x) => x.done).length / g.steps.length) * 100);
const route = () => {
  const h = location.hash.slice(1);
  return (NAV.find((n) => n[2] === h) || NAV[0])[0];
};

export {
  K,
  COLS,
  TT,
  NAV,
  I,
  dk,
  ago,
  uid,
  rnd,
  poly,
  circ,
  stk,
  seedStrokes,
  seed,
  load,
  total,
  lvl,
  cnt,
  streak,
  pct,
  route,
};
