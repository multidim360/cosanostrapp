"use strict";
/* SCHERMO INTERO: icona nella testata per attivare/disattivare.
   Dove il browser non lo supporta (es. Safari su iPhone) l'icona non compare. */
var CnExpand = k(`expand`, [
  [`path`, { d: `M8 3H5a2 2 0 0 0-2 2v3`, key: `cne1` }],
  [`path`, { d: `M21 8V5a2 2 0 0 0-2-2h-3`, key: `cne2` }],
  [`path`, { d: `M3 16v3a2 2 0 0 0 2 2h3`, key: `cne3` }],
  [`path`, { d: `M16 21h3a2 2 0 0 0 2-2v-3`, key: `cne4` }],
]);
var CnShrink = k(`shrink`, [
  [`path`, { d: `M8 3v3a2 2 0 0 1-2 2H3`, key: `cns1` }],
  [`path`, { d: `M21 8h-3a2 2 0 0 1-2-2V3`, key: `cns2` }],
  [`path`, { d: `M3 16h3a2 2 0 0 1 2 2v3`, key: `cns3` }],
  [`path`, { d: `M16 21v-3a2 2 0 0 1 2-2h3`, key: `cns4` }],
]);
var cnFsElement = () => document.fullscreenElement || document.webkitFullscreenElement;

function CnFullscreenButton() {
  const [attivo, setAttivo] = (0, v.useState)(!!cnFsElement());
  (0, v.useEffect)(() => {
    const aggiorna = () => setAttivo(!!cnFsElement());
    const eventi = [`fullscreenchange`, `webkitfullscreenchange`];
    eventi.forEach((n) => document.addEventListener(n, aggiorna));
    aggiorna();
    return () => eventi.forEach((n) => document.removeEventListener(n, aggiorna));
  }, []);
  const root = document.documentElement;
  const entra = root.requestFullscreen || root.webkitRequestFullscreen;
  if (!entra) return null;
  const cambia = () => {
    const r = cnFsElement()
      ? (document.exitFullscreen || document.webkitExitFullscreen).call(document)
      : entra.call(root);
    if (r) r.catch(() => {});
  };
  const testo = attivo ? X`Esci da schermo intero` : X`Schermo intero`;
  return (0, j.jsx)(`button`, {
    type: `button`,
    className: `text-button pause-button`,
    onClick: cambia,
    "aria-label": testo,
    title: testo,
    children: (0, j.jsx)(attivo ? CnShrink : CnExpand, { size: 22 }),
  });
}
