// Importo la libreria three.js (definita nell'importmap dentro index.html)
import * as THREE from "three";

// La tela su cui disegnare (il <canvas id="scena"> nella pagina)
const tela = document.querySelector("#scena");

// 1. LA SCENA = il mondo 3D vuoto
const scena = new THREE.Scene();

// Nebbia viola: le cose lontane sfumano nel buio (effetto orizzonte synthwave)
scena.fog = new THREE.Fog(0x0a0418, 8, 55);

// 2. LA CAMERA = il punto di vista
//    (campo visivo 70°, proporzioni schermo, piano vicino/lontano)
const camera = new THREE.PerspectiveCamera(
  70, window.innerWidth / window.innerHeight, 0.1, 100
);
camera.position.set(0, 2.5, 0);   // un po' sollevata da terra
camera.lookAt(0, 1.5, -20);       // guarda avanti verso l'orizzonte

// 3. IL RENDERER = il motore che disegna sulla tela
//    alpha:true = sfondo trasparente, così si vede il gradiente CSS dietro (il cielo)
const renderer = new THREE.WebGLRenderer({ canvas: tela, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// 4. IL PAVIMENTO A GRIGLIA
//    GridHelper crea una griglia di linee (dimensione, n. divisioni, colore, colore)
const PASSO = 2;                                   // distanza tra le linee
const griglia = new THREE.GridHelper(120, 60, 0xff4fd8, 0xff4fd8);  // rosa neon
scena.add(griglia);

// 5. ANIMAZIONE: muovo la griglia verso la camera, all'infinito
function anima() {
  requestAnimationFrame(anima);

  // sposto la griglia in avanti; quando ha percorso una cella, riparto
  griglia.position.z = (griglia.position.z + 0.08) % PASSO;

  renderer.render(scena, camera);
}
anima();

// 6. Se ridimensioni la finestra, adatto camera e renderer
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
