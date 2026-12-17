"use strict";
/* DATI DI GIOCO
   cnRoles = ruoli per numero giocatori  kt = nomi predefiniti
  cnSlots = bersagli della Mafia        cnOps/cnSetOp = operazioni notturne
   MS  = metodi d'attacco della Mafia    PS = difese della Polizia
   ICO = icone delle azioni               SG = schede armi/difese (icona, nome, effetto)
   jt  = schede ruolo (fazione, titolo, descrizione, obiettivo)
   Mt  = stato iniziale di una notte      Nt = mescola un elenco      Pt = sasso-carta-forbice */
/* Ruoli in base al numero di giocatori (6-15): Boss e Magistrato sono sempre 1 */
var CN_MIN = 6,
  CN_MAX = 15,
  CN_ROLES = {
    // giocatori: [Mafiosi, Poliziotti, Cittadini]
    6: [1, 1, 2],
    7: [1, 1, 3],
    8: [2, 1, 3],
    9: [2, 1, 4],
    10: [2, 2, 4],
    11: [3, 2, 4],
    12: [3, 2, 5],
    13: [3, 2, 6],
    14: [4, 3, 5],
    15: [4, 3, 6],
  };
function cnRoles(n) {
  let [m, p, c] = CN_ROLES[n] || CN_ROLES[8],
    many = (k, r) => Array.from({ length: k }, () => r);
  return [
    `Boss`,
    ...many(m, `Mafioso`),
    `Magistrato`,
    ...many(p, `Poliziotto`),
    ...many(c, `Cittadino`),
  ];
}
/* Bersagli che il Boss puo' indicare: se Boss+Mafiosi in gioco sono piu' di 3, la meta' (per difetto) */
function cnSlots(active) {
  let s = active.filter((x) => x.role === `Boss` || x.role === `Mafioso`).length;
  return s > 3 ? Math.floor(s / 2) : 1;
}
/* operazioni notturne della Mafia: {t: bersaglio, a: azione, x: esecutore, s: arma, d: nome imposto} */
var cnOp = () => ({ t: null, a: null, x: null, s: null, d: null });
var cnOps = (night) =>
  ((night && night.ops) || [])
    .map((op, k) => (op && op.t != null ? { ...op, k } : null))
    .filter(Boolean);
function cnSetOp(night, k, patch) {
  let ops = [...(night.ops || [])];
  while (ops.length <= k) ops.push(cnOp());
  ops[k] = { ...ops[k], ...patch };
  return ops;
}
/* "Anna, Bruno e Carla" */
var cnList = (l) => (l.length < 2 ? l.join(``) : l.slice(0, -1).join(`, `) + X` e ` + l[l.length - 1]);
/* nomi suggeriti nella schermata di configurazione, per lingua */
var CN_NAMES = {
  it: ['Anna','Bruno','Carla','Diego','Elena','Fabio','Giulia','Luca','Marco','Nadia','Oscar','Paola','Rocco','Sara','Luigi'],
  en: ['Alice','Ben','Chloe','Daniel','Emma','Frank','Grace','Henry','Isla','Jack','Kate','Liam','Mia','Noah','Olivia'],
  scn: ['Turi','Agata','Calogero','Concetta','Sebastiano','Rosalia','Carmelo','Melina','Affio','Graziella','Gaspare','Cettina','Saro','Rosy','Gaetano'],
};
var kt = CN_NAMES.it;
var MS = [`rivoltella`, `tritolo`, `veleno`, `incendio`];
/* Armi della Mafia sbloccate per atto: 1 rivoltella, 2 +veleno, 3 +tritolo, 4 +incendio */
var MS_ATTO = { rivoltella: 1, veleno: 2, tritolo: 3, incendio: 4 };
function cnArmi(atto) {
  let a = Number(atto) || 1;
  return MS.filter((n) => (MS_ATTO[n] || 1) <= a);
}
var PS = [`giubbotto`, `cane`, `pattugliamento`];
var ICO = {
  idea: `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M18 33c0-6-7-8-7-16a13 13 0 0 1 26 0c0 8-7 10-7 16z"/><path d="M19 39h10M21 44h6"/></svg>`,
  manette: `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="31" r="9"/><circle cx="36" cy="31" r="9"/><rect x="7" y="9" width="10" height="9" rx="2"/><rect x="31" y="9" width="10" height="9" rx="2"/><path d="M17 13.500h14"/><path d="M12 18v4M36 18v4"/></svg>`,
  maschera: `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M5 15c6-3 12-3 19 0 7-3 13-3 19 0 0 13-4 22-11 22-4 0-6-4-8-4s-4 4-8 4C9 37 5 28 5 15z"/><path d="M13 22c2 2 6 2 8 0M27 22c2 2 6 2 8 0"/></svg>`,
  busta: `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="10" width="40" height="28" rx="3"/><path d="M5 13l19 15 19-15"/></svg>`,
  occhio: `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M3 24s8-13 21-13 21 13 21 13-8 13-21 13S3 24 3 24z"/><circle cx="24" cy="24" r="6"/></svg>`,
  muto: `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="20"/><path d="M13 31h22M18 27v8M24 27v8M30 27v8"/><path d="M16 18h2M30 18h2"/></svg>`,
  pericolo: `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><path d="M24 6 3 42h42z"/><path d="M24 19v10M24 35.5v.5"/></svg>`,
  sospetto: `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="20"/><path d="M18 19a6 6 0 1 1 9 5c-2 1.3-3 2.5-3 5M24 35.5v.5"/></svg>`,
  difesa: `<svg viewBox="0 0 48 48" width="34" height="34" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M24 4 7 10v12c0 10.500 7.200 18.500 17 22 9.800-3.500 17-11.500 17-22V10L24 4zm0 6.200 11 3.900V22c0 7.300-4.700 13-11 15.800C17.700 35 13 29.300 13 22v-7.900l11-3.900z"/></svg>`,
  perquisizione: `<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="4.500" stroke-linecap="round" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="12"/><path d="m29 29 13 13"/></svg>`,
  attacco: `<svg viewBox="0 0 48 48" width="34" height="34" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M24 6a18 18 0 1 0 0 36a18 18 0 0 0 0-36zm0 5a13 13 0 1 1 0 26a13 13 0 0 1 0-26zm0 9.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7z"/><path fill-rule="nonzero" d="M22 1.5h4V14h-4zM22 34h4v12.500h-4zM1.500 22H14v4H1.500zM34 22h12.500v4H34z"/></svg>`,
  ricatto: `<svg viewBox="0 0 48 48" width="34" height="34" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M5 11h38a2 2 0 0 1 2 2v22a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V13a2 2 0 0 1 2-2zM7 15.800V17l17 12.500L41 17v-1.200L24 28z"/><path fill-rule="nonzero" d="M4 14.500l20 14.500l20-14.500v3L24 32 4 17.500z" fill-opacity="0"/></svg>`,
  astensione: `<svg viewBox="0 0 48 48" width="34" height="34" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><g fill-rule="nonzero"><rect x="13" y="8" width="5.500" height="22" rx="2.750"/><rect x="19.700" y="4" width="5.500" height="26" rx="2.750"/><rect x="26.400" y="7" width="5.500" height="23" rx="2.750"/><rect x="33" y="12" width="5.500" height="18" rx="2.750"/><rect x="10" y="24" width="31" height="19" rx="9"/><rect x="3.500" y="21.500" width="5.500" height="16" rx="2.750" transform="rotate(-32 6 29.500)"/></g></svg>`,
  si: `<svg viewBox="0 0 48 48" width="34" height="34" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M5 25.500l5-5 9 8.500L37.500 9.500l5 5L19 39z"/></svg>`,
  no: `<svg viewBox="0 0 48 48" width="34" height="34" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M11.500 5.500L24 18 36.500 5.500l6 6L30 24l12.500 12.500-6 6L24 30 11.500 42.500l-6-6L18 24 5.500 11.500z"/></svg>`,
};
var SG = {
  rivoltella: [
    `<svg viewBox="0 0 48 48" width="34" height="34" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 9.5h5l1.6 4.5H14v-2.5h14V14h17v5.5H28.5V22H26v3.5h-2.5L21 25.5l-2.6 16.3Q18 43.5 16.2 43.5H9.2Q7 43.5 7.4 41.3L11.5 25.5V14H8.4z M18.5 12.8h1.4v10.4h-1.4z M23 12.8h1.4v10.4h-1.4z"/><path d="M22.5 27.5h4.6q2.4 0 2.4 2.6v1.2h-2v-1.2q0-.8-.8-.8h-4.2z"/><rect x="41" y="11.2" width="3.2" height="2.8" rx=".6"/></svg>`,
    `Rivoltella`,
    `Conflitto a fuoco`,
  ],
  tritolo: [`💣`, `Tritolo`, `Attentato esplosivo`],
  ricatto: [`✉️`, `Ricatto`, `Minaccia`],
  incendio: [`🔥`, `Incendio`, `Rogo doloso`],
  veleno: [`☠️`, `Veleno`, `Avvelenamento alimentare`],
  giubbotto: [
    `<svg viewBox="0 0 48 48" width="34" height="34" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M14 4h7q3 9 6 0h7l1.4 10Q31 18.5 34 26l3 2v14H11V28l3-2Q17 18.5 12.6 14z M18 20h12v15.5H18z M19.5 21.5v12.5h9V21.5z M11 33h3.2v1.6H11z M33.8 33H37v1.6h-3.2z"/></svg>`,
    `Giubbotto`,
    `Ferma il conflitto a fuoco`,
  ],
  cane: [
    `<svg viewBox="0 0 48 48" width="34" height="34" fill="currentColor" fill-rule="evenodd" xmlns="http://www.w3.org/2000/svg"><path d="M6 45L9 27 8 22 10 3l8.6 10.2L25 2l6.4 15L34 22l11 3.6q2.4.9 1.8 3.4-.5 2.4-2.4 3.2L34 34.4V45z M25 7l3 9.5-6.2-2.6z M32.4 21.6a1.4 1.4 0 1 0 0 2.8a1.4 1.4 0 0 0 0-2.8z M7 38.2l26 .2v2.2L6.6 40.4z"/></svg>`,
    `Cane cinofilo`,
    `Ferma tritolo, veleno e incendio`,
  ],
  pattugliamento: [`🚓`, `Pattugliamento`, `Aiuto generico, non ferma il veleno`],
};
var jt = {
  Boss: {
    faction: `Mafia`,
    title: `Il regista nell’ombra`,
    brief: `Conosci da subito i tuoi Mafiosi e ogni notte indichi il bersaglio (più di uno se la famiglia è numerosa). Se resti senza scagnozzi, attacchi o ricatti da solo.`,
    objective: `Evita il carcere e porta la Mafia alla maggioranza numerica.`,
  },
  Mafioso: {
    faction: `Mafia`,
    title: `La mano operativa`,
    brief: `Ricevi i bersagli del Boss. Quando sei l’esecutore, scegli attacco, ricatto o astensione. Se un compare prima di te attacca con la rivoltella, puoi unirti al conflitto a fuoco. Conosci gli altri Mafiosi, ma non sai chi sia il Boss.`,
    objective: `Proteggi il Boss e confondi il Tribunale.`,
  },
  Magistrato: {
    faction: `Legalità`,
    title: `La guida dell’indagine`,
    brief: `Ogni notte suggerisci alla Polizia chi proteggere; in tribunale apri i dossier e conduci gli interrogatori. Conosci chi fa il Poliziotto.`,
    objective: `Convinci la città ad arrestare il Boss.`,
  },
  Poliziotto: {
    faction: `Legalità`,
    title: `La scorta della città`,
    brief: `Ogni notte proteggi una persona tra il Magistrato, chi ti indica il Magistrato e chi ti segnala il testimone, scegliendo la difesa. Se resti l’unico Poliziotto puoi proteggerne due, con due mezzi diversi.`,
    objective: `Fai fallire gli attentati e aiuta il Magistrato.`,
  },
  Cittadino: {
    faction: `Città`,
    title: `Occhi e voce della piazza`,
    brief: `Ogni notte segnala in segreto il giocatore che ti convince meno, oppure scegli «Nun sacciu nenti». A volte puoi essere testimone oculare di ciò che ha fatto la Mafia.`,
    objective: `Interpreta gli indizi e vota per arrestare il Boss.`,
  },
};
var Mt = () => ({
  ops: [],
  bossShare: false,
  mafiaPick: {},
  police: {},
  bossPunishId: null,
  policeOfferId: null,
  recruitId: null,
  recruitReply: null,
  policeOfferReply: null,
  magVest: !1,
  mafiaAbstentions: {},
  witnessTipId: null,
  witnessTipLate: false,
  witnessMode: null,
  witnessTipSel: null,
  witnessTipKind: null,
  mafiaJoin: {},
  policeSuggestionId: null,
  magOrders: [],
  suspicions: {},
  susYes: {},
  investigationTargetId: null,
  investigationResult: null,
  retaliationTargetId: null,
  retaliationSign: null,
  bonusMode: null,
  bonusExecutorId: null,
  witnessNote: null,
  witnessRoll: Math.random(),
});
function Nt(e) {
  let t = [...e];
  for (let e = t.length - 1; e > 0; --e) {
    let n = Math.floor(Math.random() * (e + 1));
    [t[e], t[n]] = [t[n], t[e]];
  }
  return t;
}
function Pt(e, t) {
  return e === t
    ? 0
    : (e === `carta` && t === `sasso`) ||
        (e === `sasso` && t === `forbice`) ||
        (e === `forbice` && t === `carta`)
      ? 1
      : -1;
}

