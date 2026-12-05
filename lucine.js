// FESTONE DI LUCINE NATALIZIE
// Disegna in cima alla pagina un filo che pende a "festoni" (archi)
// con delle lampadine colorate che si accendono e si spengono a caso.

const contenitore = document.querySelector("#lucine");

// Colori delle lampadine (rosso, verde, oro, blu)
const COLORI = ["#ff2b4a", "#2bff6a", "#ffc83c", "#3cc8ff"];

const LARGHEZZA_FESTONE = 220;  // larghezza circa di ogni arco, in pixel
const ABBASSAMENTO = 34;        // quanto pende il filo al centro dell'arco
const LAMPADINE_PER_FESTONE = 6;
const ALTEZZA_GANCIO = 4;       // dove è appeso il filo (dal bordo alto)

function disegnaLucine() {
  const larghezza = contenitore.clientWidth;

  // quanti archi entrano nella larghezza dello schermo (almeno 2)
  const numeroFestoni = Math.max(2, Math.round(larghezza / LARGHEZZA_FESTONE));
  const passo = larghezza / numeroFestoni;

  // 1. IL FILO: un disegno SVG fatto di archi (curve di Bézier)
  let percorso = `M 0 ${ALTEZZA_GANCIO}`;
  for (let i = 0; i < numeroFestoni; i++) {
    const centroX = passo * i + passo / 2;
    const fineX = passo * (i + 1);
    // il punto di controllo sta in basso al doppio dell'abbassamento:
    // così il punto più basso della curva arriva proprio ad ABBASSAMENTO
    percorso += ` Q ${centroX} ${ALTEZZA_GANCIO + ABBASSAMENTO * 2} ${fineX} ${ALTEZZA_GANCIO}`;
  }

  let html =
    `<svg class="filo" width="${larghezza}" height="${ALTEZZA_GANCIO + ABBASSAMENTO + 4}">` +
    `<path d="${percorso}" /></svg>`;

  // 2. LE LAMPADINE: le distribuisco lungo ogni arco
  let conta = 0;
  for (let i = 0; i < numeroFestoni; i++) {
    const inizioX = passo * i;
    for (let j = 0; j < LAMPADINE_PER_FESTONE; j++) {
      // t va da 0 (inizio arco) a 1 (fine arco)
      const t = (j + 0.5) / LAMPADINE_PER_FESTONE;

      // posizione sulla curva (formula della curva di Bézier)
      const x = inizioX + passo * t;
      const y = ALTEZZA_GANCIO + ABBASSAMENTO * 2 * 2 * t * (1 - t);

      // inclinazione del filo in quel punto: la lampadina pende perpendicolare
      const pendenza = (ABBASSAMENTO * 2 * 2 * (1 - 2 * t)) / passo;
      const angolo = Math.atan(pendenza) * 180 / Math.PI;

      const colore = COLORI[conta % COLORI.length];
      // ogni lampadina ha un ritmo diverso, così non lampeggiano tutte insieme
      const durata = (1.4 + Math.random() * 2.2).toFixed(2);
      const ritardo = (-Math.random() * 4).toFixed(2);

      html +=
        `<span class="lampadina" style="left:${x}px; top:${y}px; ` +
        `--colore:${colore}; --angolo:${angolo}deg; ` +
        `--durata:${durata}s; --ritardo:${ritardo}s"></span>`;
      conta++;
    }
  }

  contenitore.innerHTML = html;
}

disegnaLucine();

// Se cambia la larghezza della finestra, ridisegno il festone
// (aspetto che l'utente finisca di ridimensionare)
let attesa;
let ultimaLarghezza = contenitore.clientWidth;
window.addEventListener("resize", () => {
  clearTimeout(attesa);
  attesa = setTimeout(() => {
    if (contenitore.clientWidth !== ultimaLarghezza) {
      ultimaLarghezza = contenitore.clientWidth;
      disegnaLucine();
    }
  }, 200);
});
