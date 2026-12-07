"use strict";
/* ICONE: helper di creazione e componenti icona vettoriali (set Lucide) usati nelle schermate.
   Nomi brevi (es. yt = martelletto, vt = occhio): sono usati come componenti React. */
var ot = (...e) =>
  e
    .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
    .join(` `)
    .trim();
var st = (e) => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase();
var ct = (e) =>
  e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => (n ? n.toUpperCase() : t.toLowerCase()));
var lt = (e) => {
  let t = ct(e);
  return t.charAt(0).toUpperCase() + t.slice(1);
};
var ut = {
  xmlns: `http://www.w3.org/2000/svg`,
  width: 24,
  height: 24,
  viewBox: `0 0 24 24`,
  fill: `none`,
  stroke: `currentColor`,
  strokeWidth: 2,
  strokeLinecap: `round`,
  strokeLinejoin: `round`,
};
var dt = (e) => {
  for (let t in e) if (t.startsWith(`aria-`) || t === `role` || t === `title`) return !0;
  return !1;
};
var ft = (0, v.createContext)({});
var pt = () => (0, v.useContext)(ft);
var mt = (0, v.forwardRef)(
  (
    {
      color: e,
      size: t,
      strokeWidth: n,
      absoluteStrokeWidth: r,
      className: i = ``,
      children: a,
      iconNode: o,
      ...s
    },
    c,
  ) => {
    let {
        size: l = 24,
        strokeWidth: u = 2,
        absoluteStrokeWidth: d = !1,
        color: f = `currentColor`,
        className: p = ``,
      } = pt() ?? {},
      m = (r ?? d) ? (Number(n ?? u) * 24) / Number(t ?? l) : (n ?? u);
    return (0, v.createElement)(
      `svg`,
      {
        ref: c,
        ...ut,
        width: t ?? l ?? ut.width,
        height: t ?? l ?? ut.height,
        stroke: e ?? f,
        strokeWidth: m,
        className: ot(`lucide`, p, i),
        ...(!a && !dt(s) && { "aria-hidden": `true` }),
        ...s,
      },
      [...o.map(([e, t]) => (0, v.createElement)(e, t)), ...(Array.isArray(a) ? a : [a])],
    );
  },
);
var k = (e, t) => {
  let n = (0, v.forwardRef)(({ className: n, ...r }, i) =>
    (0, v.createElement)(mt, {
      ref: i,
      iconNode: t,
      className: ot(`lucide-${st(lt(e))}`, `lucide-${e}`, n),
      ...r,
    }),
  );
  return ((n.displayName = lt(e)), n);
};
var ht = k(`badge-check`, [
  [
    `path`,
    {
      d: `M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z`,
      key: `3c2336`,
    },
  ],
  [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
]);
var A = k(`chevron-right`, [[`path`, { d: `m9 18 6-6-6-6`, key: `mthhwq` }]]);
var gt = k(`clock-3`, [
  [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
  [`path`, { d: `M12 6v6h4`, key: `135r8i` }],
]);
var _t = k(`crosshair`, [
  [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
  [`line`, { x1: `22`, x2: `18`, y1: `12`, y2: `12`, key: `l9bcsi` }],
  [`line`, { x1: `6`, x2: `2`, y1: `12`, y2: `12`, key: `13hhkx` }],
  [`line`, { x1: `12`, x2: `12`, y1: `6`, y2: `2`, key: `10w3f3` }],
  [`line`, { x1: `12`, x2: `12`, y1: `22`, y2: `18`, key: `15g9kq` }],
]);
var vt = k(`eye`, [
  [
    `path`,
    {
      d: `M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,
      key: `1nclc0`,
    },
  ],
  [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
]);
var yt = k(`gavel`, [
  [`path`, { d: `m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381`, key: `pgg06f` }],
  [`path`, { d: `m16 16 6-6`, key: `vzrcl6` }],
  [`path`, { d: `m21.5 10.5-8-8`, key: `a17d9x` }],
  [`path`, { d: `m8 8 6-6`, key: `18bi4p` }],
  [`path`, { d: `m8.5 7.5 8 8`, key: `1oyaui` }],
]);
var bt = k(`hand`, [
  [`path`, { d: `M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2`, key: `1fvzgz` }],
  [`path`, { d: `M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2`, key: `1kc0my` }],
  [`path`, { d: `M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8`, key: `10h0bg` }],
  [
    `path`,
    {
      d: `M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15`,
      key: `1s1gnw`,
    },
  ],
]);
var xt = k(`lock-keyhole`, [
  [`circle`, { cx: `12`, cy: `16`, r: `1`, key: `1au0dj` }],
  [`rect`, { x: `3`, y: `10`, width: `18`, height: `12`, rx: `2`, key: `6s8ecr` }],
  [`path`, { d: `M7 10V7a5 5 0 0 1 10 0v3`, key: `1pqi11` }],
]);
var St = k(`rotate-ccw`, [
  [`path`, { d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`, key: `1357e3` }],
  [`path`, { d: `M3 3v5h5`, key: `1xhq8a` }],
]);
var CnPause = k(`pause`, [
  [`rect`, { x: `14`, y: `3`, width: `5`, height: `18`, rx: `1`, key: `cnp1` }],
  [`rect`, { x: `5`, y: `3`, width: `5`, height: `18`, rx: `1`, key: `cnp2` }],
]);
var CnUpload = k(`upload`, [
  [`path`, { d: `M12 3v12`, key: `cnu1` }],
  [`path`, { d: `m17 8-5-5-5 5`, key: `cnu2` }],
  [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `cnu3` }],
]);
var CnDownload = k(`download`, [
  [`path`, { d: `M12 15V3`, key: `cnd1` }],
  [`path`, { d: `m7 10 5 5 5-5`, key: `cnd2` }],
  [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `cnd3` }],
]);
var Ct = k(`shield`, [
  [
    `path`,
    {
      d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
      key: `oel41y`,
    },
  ],
]);
var wt = k(`skull`, [
  [`path`, { d: `m12.5 17-.5-1-.5 1h1z`, key: `3me087` }],
  [
    `path`,
    {
      d: `M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z`,
      key: `1o5pge`,
    },
  ],
  [`circle`, { cx: `15`, cy: `12`, r: `1`, key: `1tmaij` }],
  [`circle`, { cx: `9`, cy: `12`, r: `1`, key: `1vctgf` }],
]);
var Tt = k(`users`, [
  [`path`, { d: `M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`, key: `1yyitq` }],
  [`path`, { d: `M16 3.128a4 4 0 0 1 0 7.744`, key: `16gr8j` }],
  [`path`, { d: `M22 21v-2a4 4 0 0 0-3-3.87`, key: `kshegd` }],
  [`circle`, { cx: `9`, cy: `7`, r: `4`, key: `nufk8` }],
]);
var Et = k(`volume-2`, [
  [
    `path`,
    {
      d: `M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`,
      key: `uqj9uw`,
    },
  ],
  [`path`, { d: `M16 9a5 5 0 0 1 0 6`, key: `1q6k2b` }],
  [`path`, { d: `M19.364 18.364a9 9 0 0 0 0-12.728`, key: `ijwkga` }],
]);

