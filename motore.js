"use strict";
/* LINGUE - MOTORE DI TRADUZIONE
   X`testo ${valore}` = frase con variabili        TT(testo) = testo semplice (nomi dei ruoli, ecc.)
   cnApply(lingua) = traduce i dati statici (schede ruolo, armi, fasi) quando cambia la lingua */
function X(s, ...v) {
  let k = s[0];
  for (let i = 1; i < s.length; i++) k += `{${i - 1}}` + s[i];
  if (window.__cnLang === `en` && Object.prototype.hasOwnProperty.call(EN, k))
    return EN[k].replace(/\{(\d+)\}/g, (m, n) => v[n]);
  let r = s[0];
  for (let i = 1; i < s.length; i++) r += v[i - 1] + s[i];
  return r;
}
function TT(t) {
  return window.__cnLang === `en` && Object.prototype.hasOwnProperty.call(EN, t) ? EN[t] : t;
}
var CN_ORIG = null;
function cnApply(l) {
  window.__cnLang = l;
  if (cnApply.l === l) return 0;
  if (CN_ORIG === null) CN_ORIG = JSON.parse(JSON.stringify({ SG: SG, jt: jt, P: CN_PHASES }));
  cnApply.l = l;
  for (let k in CN_ORIG.SG) {
    SG[k][1] = TT(CN_ORIG.SG[k][1]);
    SG[k][2] = TT(CN_ORIG.SG[k][2]);
  }
  for (let k in CN_ORIG.jt) {
    for (let f of [`title`, `brief`, `objective`]) jt[k][f] = TT(CN_ORIG.jt[k][f]);
  }
  for (let k in CN_ORIG.P) CN_PHASES[k] = TT(CN_ORIG.P[k]);
  return 0;
}

