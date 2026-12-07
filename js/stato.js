"use strict";
/* STATO E SALVATAGGIO
   HR0 = stato iniziale dell'udienza     CN_KEY = chiave del salvataggio (localStorage)
   cnLoad/cnClear = leggi/cancella la partita salvata (+ salvataggio alla chiusura della pagina)
   cnRename = rinomina i giocatori nei testi gia' scritti      CN_PHASES = nomi delle fasi riprendibili
   polSeat = chi occupa il posto di Poliziotto */
var HR0 = () => ({
  view: `hub`,
  kind: null,
  targetId: null,
  open: !1,
  result: null,
  cred: null,
  names: [],
  heard: [],
  volDone: !1,
  intDone: !1,
  bonusDone: !1,
  bonusPool: [],
  searchDone: !1,
});
var CN_KEY = `cosanostra.partita.v1`;
// Ordine dei turni segreti: 6 casi, uno per atto, mai ripetuti nella stessa partita.
// B = Boss, M1/M2 = scagnozzi, G = Magistrato, P = Poliziotto, C1..C3 = cittadini, * = testimone oculare
var cnCaseTable = [
  [`B`, `M1`, `M2`, `C1*`, `G`, `P`, `C2`, `C3`],
  [`G`, `P`, `C2*`, `B`, `M2`, `M1`, `C3`, `C1`],
  [`C2`, `B`, `G`, `M1`, `C3*`, `C1`, `M2`, `P`],
  [`C3`, `C2`, `B`, `G`, `C1*`, `M2`, `P`, `M1`],
  [`G`, `C3`, `P`, `B`, `M1`, `C2*`, `C1`, `M2`],
  [`B`, `G`, `M2`, `C3*`, `P`, `C1`, `M1`, `C2`],
];
var CN_CFG0 = { justice: `all`, mafia: `majority`, newPolice: !0, newBoss: !0, acts: 6, hearing: 5 };
// Atti di gioco: da 4 a 8. Fino a 8 giocatori il massimo e' 6, da 9 giocatori il minimo e' 6.
function cnActsOk(k, nPlayers) {
  return Number.isInteger(k) && k >= 4 && k <= 8 && (nPlayers <= 8 ? k <= 6 : k >= 6);
}
function cnActs(c, nPlayers) {
  return c && cnActsOk(c.acts, nPlayers) ? c.acts : 6;
}
// Durata dell'udienza pubblica in minuti: da 3 a 7 (default 5)
function cnHearing(c) {
  return c && Number.isInteger(c.hearing) && c.hearing >= 3 && c.hearing <= 7 ? c.hearing : 5;
}
function cnCfgClean(c) {
  c = c && typeof c === `object` ? c : {};
  return {
    justice: c.justice === `boss` ? `boss` : `all`,
    mafia: c.mafia === `elect` ? `elect` : `majority`,
    newPolice: c.newPolice !== !1,
    newBoss: c.newBoss !== !1,
    acts: Number.isInteger(c.acts) && c.acts >= 4 && c.acts <= 8 ? c.acts : 6,
    hearing: cnHearing(c),
  };
}
function cnShuffle(list) {
  let r = [...list];
  for (let k = r.length - 1; k > 0; k--) {
    let q = Math.floor(Math.random() * (k + 1));
    [r[k], r[q]] = [r[q], r[k]];
  }
  return r;
}
function cnShuffle6() {
  return cnShuffle([0, 1, 2, 3, 4, 5]);
}
function cnBossBefore(list) {
  let bi = list.findIndex((z) => z.role === `Boss`);
  if (bi <= 0) return list;
  let before = list.slice(0, bi);
  return [
    ...before.filter((z) => z.role !== `Mafioso`),
    list[bi],
    ...before.filter((z) => z.role === `Mafioso`),
    ...list.slice(bi + 1),
  ];
}
function cnParse(raw, strict) {
  try {
    if (!raw) return null;
    let d = JSON.parse(raw);
    if (
      !d ||
      d.v !== 1 ||
      !d.s ||
      !Array.isArray(d.s.players) ||
      d.s.players.length < CN_MIN ||
      d.s.players.length > CN_MAX ||
      typeof d.s.phase !== `string`
    )
      return null;
    if (strict && !Object.prototype.hasOwnProperty.call(CN_PHASES, d.s.phase)) return null;
    return d;
  } catch {
    return null;
  }
}
function cnLoad() {
  try {
    return cnParse(window.localStorage.getItem(CN_KEY));
  } catch {
    return null;
  }
}
function cnClear() {
  window.__cnSnap = null;
  try {
    window.localStorage.removeItem(CN_KEY);
  } catch {}
}
typeof window < `u` &&
  (() => {
    let flush = () => {
      try {
        window.__cnSnap && window.localStorage.setItem(CN_KEY, window.__cnSnap);
      } catch {}
    };
    (window.addEventListener(`pagehide`, flush),
      window.addEventListener(`beforeunload`, flush),
      document.addEventListener(`visibilitychange`, () => {
        document.visibilityState === `hidden` && flush();
      }));
  })();
function cnRename(obj, map) {
  let ks = Object.keys(map);
  if (!ks.length) return obj;
  let re = new RegExp(
    "(?<![\\p{L}\\p{N}])(" +
      ks
        .sort((a, b) => b.length - a.length)
        .map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|") +
      ")(?![\\p{L}\\p{N}])",
    "gu",
  );
  try {
    return JSON.parse(
      JSON.stringify(obj).replace(re, (m0, g) => JSON.stringify(map[g]).slice(1, -1)),
    );
  } catch {
    return obj;
  }
}
var CN_PHASES = {
  rolePass: `Distribuzione dei ruoli`,
  roundIntro: `Inizio turno`,
  secretPass: `Azioni segrete della notte`,
  resolution: `Esito della notte`,
  magistrateReview: `Fascicoli del Magistrato`,
  discussion: `Discussione in piazza`,
  votePass: `Voto segreto`,
  voteResult: `Esito del voto`,
  magistrateElectionNews: `Annuncio pubblico`,
  magistrateElectionPass: `Elezione del Magistrato`,
  magistrateElectionResult: `Nuovo Magistrato`,
  policeElectionPass: `Nomina del Poliziotto`,
  policeElectionResult: `Nuovo Poliziotto`,
};
var polSeat = (x) => !!x && (x.role === `Poliziotto` || x.corruptPolice === !0);

