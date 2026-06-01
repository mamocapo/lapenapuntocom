// Prende la figura centrale dalla pagina
const figura = document.querySelector(".foto-centrale");

// Quanto forte è l'effetto (più alto = si muove di più)
const SPOSTAMENTO = 90;   // pixel di scorrimento massimo
const INCLINAZIONE = 30;  // gradi di rotazione massimi

// Ad ogni movimento del mouse...
window.addEventListener("mousemove", (e) => {
  // posizione del mouse da -0.5 a +0.5 rispetto al centro schermo
  const x = e.clientX / window.innerWidth  - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;

  // calcolo spostamento e rotazione
  const spostaX = -x * SPOSTAMENTO;
  const spostaY = -y * SPOSTAMENTO;
  const ruotaY  =  x * INCLINAZIONE;   // gira a destra/sinistra
  const ruotaX  = -y * INCLINAZIONE;   // gira su/giù

  // applico la trasformazione alla figura
  figura.style.transform =
    `translate(${spostaX}px, ${spostaY}px) ` +
    `rotateX(${ruotaX}deg) rotateY(${ruotaY}deg)`;
});

// Quando il mouse esce dalla finestra, la figura torna dritta
window.addEventListener("mouseleave", () => {
  figura.style.transform = "translate(0,0) rotateX(0) rotateY(0)";
});
