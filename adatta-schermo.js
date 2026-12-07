"use strict";
/* ADATTA ALLO SCHERMO: sugli schermi orizzontali, se una schermata (o una finestra) non ci sta,
   la riduce quanto basta per evitare di scorrere. Sotto il 65% si torna allo scorrimento. */
(() => {
  const orizzontale = window.matchMedia(
    "(min-width: 900px) and (min-height: 500px) and (orientation: landscape)",
  );
  const MINIMO = 0.65;
  const riduci = (el, eccesso, altezza, applica = () => {}) => {
    let zoom = 1;
    for (let i = 0; i < 12 && eccesso() > 1 && zoom > MINIMO; i++) {
      zoom = Math.max(MINIMO, zoom * Math.min(0.97, Math.max(0.85, 1 - eccesso() / altezza())));
      el.style.zoom = zoom;
      applica(zoom);
    }
  };
  const adatta = () => {
    const pagina = document.querySelector(".app-shell > main");
    const finestra = document.querySelector(".modal-backdrop > *");
    const posizione = window.scrollY;
    if (pagina) pagina.style.zoom = "";
    if (finestra) finestra.style.zoom = finestra.style.maxHeight = "";
    if (!orizzontale.matches) return;
    const doc = document.documentElement;
    if (pagina)
      riduci(pagina, () => doc.scrollHeight - window.innerHeight, () => doc.scrollHeight);
    if (finestra)
      riduci(finestra, () => finestra.scrollHeight - finestra.clientHeight, () => finestra.scrollHeight, (zoom) => {
        // l'altezza massima va compensata, altrimenti si riduce insieme al contenuto
        finestra.style.maxHeight = `calc((100svh - 24px) / ${zoom})`;
      });
    window.scrollTo(0, posizione);
  };
  let attesa = 0;
  const richiedi = () => {
    cancelAnimationFrame(attesa);
    attesa = requestAnimationFrame(adatta);
  };
  new MutationObserver(richiedi).observe(document.getElementById("root"), {
    childList: true,
    subtree: true,
    characterData: true,
  });
  window.addEventListener("resize", richiedi);
  window.addEventListener("load", richiedi);
  document.addEventListener("load", richiedi, true); // immagini
  document.fonts?.ready.then(richiedi);
})();
