"use strict";
/* COMPONENTI RIUTILIZZABILI
   It = tendina 'Seleziona un giocatore'       Dq = domanda con due tasti (+ tendina)
   Nm = scelta multipla di nomi (chip)          Lt = selettore arma/difesa
   Rt = elenco giocatori e loro stato            zt = radice dell'app (router) */
/* (IO) accanto al giocatore di turno quando il suo nome compare in un elenco */
function cnMeTag(id) {
  return window.__cnMe != null && id === window.__cnMe ? (window.__cnLang === `en` ? ` (ME)` : ` (IO)`) : ``;
}
function It({
  label: e,
  players: t,
  selected: n,
  onSelect: r,
  immediate: i = !1,
  disabled: a = !1,
  tags: tg = null,
}) {
  return (0, j.jsxs)(`label`, {
    className: `select-field`,
    style: { marginTop: `6px`, marginBottom: `6px` },
    children: [
      (0, j.jsx)(`span`, { children: e }),
      (0, j.jsxs)(`select`, {
        value: n ?? ``,
        disabled: a,
        onChange: (z) => {
          let q = Number(z.target.value);
          Number.isNaN(q) || r(q);
        },
        children: [
          (0, j.jsx)(`option`, { value: ``, disabled: !0, children: X`Seleziona un giocatore` }),
          t.map((p) =>
            (0, j.jsx)(`option`, { value: p.id, children: p.name + cnMeTag(p.id) + (tg && tg[p.id] ? ` (` + tg[p.id] + `)` : ``) }, p.id),
          ),
        ],
      }),
    ],
  });
}
/* Elenco di nomi a tasti (al posto della tendina): si tocca il proprio nome */
function NameButtons({ label, players, selected, onSelect }) {
  return (0, j.jsxs)(`fieldset`, {
    className: `name-buttons`,
    children: [
      (0, j.jsx)(`legend`, { children: label }),
      (0, j.jsx)(`div`, {
        className: `name-buttons-grid`,
        role: `group`,
        "aria-label": label,
        children: players.map((p) =>
          (0, j.jsx)(
            `button`,
            {
              type: `button`,
              className: selected === p.id ? `selected` : ``,
              "aria-pressed": selected === p.id,
              onClick: () => onSelect(p.id),
              children: p.name,
            },
            p.id,
          ),
        ),
      }),
    ],
  });
}
function Dq({ q, a, b, mode, onA, onB, players, selected, onSelect, listLabel, tags, help, iconA, iconB, banner, extra }) {
  let bs = { padding: `10px 8px`, lineHeight: 1.2, fontSize: `.8rem` };
  return (0, j.jsxs)(`div`, {
    className: `dq-block`,
    style: { margin: `6px 0 24px` },
    children: [
      banner ||
        (0, j.jsx)(`p`, {
          style: {
            fontFamily: `var(--font-display)`,
            fontSize: `1.4rem`,
            lineHeight: 1.15,
            letterSpacing: `-.02em`,
            margin: `0 0 14px`,
          },
          children: q,
        }),
      help && (0, j.jsx)(`p`, { className: `action-help susp-help`, children: help }),
      (0, j.jsxs)(`div`, {
        className: `segmented has-icons`,
        style: { marginBottom: `18px` },
        role: `group`,
        "aria-label": q,
        children: [
          (0, j.jsx)(`button`, {
            type: `button`,
            className: mode === `yes` ? `active` : ``,
            style: bs,
            onClick: onA,
            children: [(0, j.jsx)(`span`, { className: `btn-ico`, "aria-hidden": `true`, dangerouslySetInnerHTML: { __html: ICO[iconA || `idea`] } }), a],
          }),
          (0, j.jsx)(`button`, {
            type: `button`,
            className: mode === `no` ? `active` : ``,
            style: bs,
            onClick: onB,
            children: [(0, j.jsx)(`span`, { className: `btn-ico`, "aria-hidden": `true`, dangerouslySetInnerHTML: { __html: ICO[iconB || `muto`] } }), b],
          }),
        ],
      }),
      mode === `yes` &&
        (0, j.jsx)(It, {
          label: listLabel,
          players: players,
          selected: selected,
          onSelect: onSelect,
          tags: tags,
        }),
      mode === `yes` && extra && (0, j.jsx)(`div`, { className: `dq-extra`, children: extra }),
    ],
  });
}
function Nm({ label: e, players: t, selected: n, onToggle: r }) {
  return (0, j.jsxs)(`fieldset`, {
    className: `choice-fieldset`,
    children: [
      (0, j.jsx)(`legend`, { children: e }),
      (0, j.jsx)(`div`, {
        className: `choice-grid`,
        children: t.map((e) =>
          (0, j.jsxs)(
            `button`,
            {
              type: `button`,
              "aria-label": e.name,
              "aria-pressed": n.includes(e.id),
              disabled: !!e.disabled,
              className: n.includes(e.id) ? `selected` : ``,
              onClick: () => r(e.id),
              children: [
                (0, j.jsx)(`span`, { children: e.name.slice(0, 1).toUpperCase() }),
                (0, j.jsx)(`strong`, { children: e.name + cnMeTag(e.id) }),
                e.badges &&
                  e.badges.length > 0 &&
                  (0, j.jsx)(`span`, {
                    className: `choice-badges`,
                    title: e.badges.map((b) => SG[b][1]).join(`, `),
                    children: e.badges.map((b) =>
                      (0, j.jsx)(
                        `i`,
                        SG[b][0].startsWith(`<svg`)
                          ? { key: b, dangerouslySetInnerHTML: { __html: SG[b][0] } }
                          : { key: b, children: SG[b][0] },
                      ),
                    ),
                  }),
              ],
            },
            e.id,
          ),
        ),
      }),
    ],
  });
}
function Lt({ value: e, onChange: t, kind: k, off: o, extra: ex, noSigns: ns }) {
  let L = ns ? [] : k === `police` ? PS : cnArmi(window.__cnAct);
  return (0, j.jsx)(`div`, {
    className: (k === `police` ? `sign-picker police` : `sign-picker`) + (ex ? ` with-extra` : ``),
    children: [...L.map((n) =>
      (0, j.jsxs)(
        `button`,
        {
          className: e === n ? `selected` : ``,
          disabled: [].concat(o ?? []).includes(n),
          onClick: () => t(n),
          children: [
            (0, j.jsx)(`span`, {
              className: `sign-emoji`,
              "aria-hidden": `true`,
              ...(SG[n][0].startsWith(`<svg`)
                ? { dangerouslySetInnerHTML: { __html: SG[n][0] } }
                : { children: SG[n][0] }),
            }),
            (0, j.jsx)(`strong`, { children: SG[n][1] }),
            (0, j.jsx)(`small`, { children: SG[n][2] }),
          ],
        },
        n,
      ),
    ),
    ex &&
      (0, j.jsxs)(
        `button`,
        {
          type: `button`,
          className: ex.active ? `selected` : ``,
          disabled: ex.disabled,
          onClick: ex.onClick,
          children: [
            (0, j.jsx)(`span`, { className: `sign-emoji`, "aria-hidden": `true`, children: ex.icon }),
            (0, j.jsx)(`strong`, { children: ex.title }),
            (0, j.jsx)(`small`, { children: ex.sub }),
          ],
        },
        `extra`,
      ),
    ],
  });
}
function Rt({ players: e }) {
  return (0, j.jsx)(`div`, {
    className: `roster`,
    "aria-label": X`Stato dei giocatori`,
    children: e.map((e) =>
      (0, j.jsxs)(
        `div`,
        {
          className: `roster-person status-${e.status}`,
          children: [
            (0, j.jsx)(`span`, { children: e.name.slice(0, 1).toUpperCase() }),
            (0, j.jsxs)(`div`, {
              children: [
                (0, j.jsx)(`strong`, { children: e.name }),
                (0, j.jsx)(`small`, {
                  children:
                    e.status === `active`
                      ? X`In gioco`
                      : e.status === `dead`
                        ? X`Cimitero`
                        : X`Prigione`,
                }),
              ],
            }),
          ],
        },
        e.id,
      ),
    ),
  });
}
function zt() {
  return (0, j.jsx)(rt, {
    children: (0, j.jsxs)($e, {
      children: [
        (0, j.jsx)(Ze, { path: `/`, element: (0, j.jsx)(Ft, {}) }),
        (0, j.jsx)(Ze, { path: `*`, element: (0, j.jsx)(Ft, {}) }),
      ],
    }),
  });
}

/* LOGO della testata: monogramma sui telefoni in verticale, logo intero dagli schermi di 620px. */
function CnLogo() {
  return (0, j.jsxs)(`picture`, {
    className: `header-logo`,
    children: [
      (0, j.jsx)(`source`, { media: `(min-width: 620px)`, srcSet: `assets/logo.png` }),
      (0, j.jsx)(`img`, { src: `assets/logo-compatto.png`, alt: `Cosa Nostra` }),
    ],
  });
}

/* TITOLO delle schermate iniziali: logo su tre righe. */
function CnTitle() {
  return (0, j.jsx)(`h1`, {
    className: `title-logo`,
    children: (0, j.jsx)(`img`, {
      src: `assets/logo-titolo.png`,
      alt: `Cosa.. Nostra! Prototipo pass-and-play`,
    }),
  });
}
