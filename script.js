const letters = [
  {
    date: "12 de octubre de 2018",
    title: "Antes de que todo cambiara",
    accent: "todo cambiara",
    paragraphs: [
      "Amor mío:",
      "A veces vuelvo a aquella tarde en que el mundo todavía cabía en una caminata sin rumbo. La luz se quedaba prendida en tu pelo y yo inventaba cualquier excusa para que el camino a casa durara un poco más.",
      "No sabíamos que también se puede extrañar un instante mientras todavía está ocurriendo. Por eso guardé tu risa en la memoria, junto con el olor a lluvia en la vereda y la promesa distraída de volver a vernos al día siguiente.",
      "Si alguna vez dudas de dónde empezó todo, fue ahí: en lo pequeño, en tu mano rozando la mía, en ese silencio que no pedía explicaciones."
    ],
    signoff: "Con la primera de mis certezas,",
    signature: "quien te eligió sin saberlo"
  },
  {
    date: "3 de marzo de 2020",
    title: "Incluso en la distancia",
    accent: "la distancia",
    paragraphs: [
      "Mi cielo:",
      "La ciudad de esta ventana no se parece a la nuestra. Aquí las noches son más largas, y el tren que pasa tarde hace vibrar los vasos como si alguien llamara desde muy lejos.",
      "Pero aprendí que la distancia no es solamente lo que hay entre dos lugares. También es la costumbre de guardar una historia para contártela, de mirar algo bonito y pensar: esto tendría que verlo contigo.",
      "Te llevo en las cosas que no saben despedirse: en el café de la mañana, en la canción sin letra que tarareo, en esa estrella que busco antes de cerrar los ojos. No estás aquí, y sin embargo sigues siendo mi lugar."
    ],
    signoff: "Desde este lado del mapa,",
    signature: "a un abrazo de distancia"
  },
  {
    date: "21 de junio de 2022",
    title: "El miedo al tiempo",
    accent: "al tiempo",
    paragraphs: [
      "Vida mía:",
      "Hoy encontré una fotografía doblada entre las páginas de un libro. Éramos más jóvenes en ella, aunque quizá solo teníamos menos miedo. Me quedé mirándola como quien escucha una puerta abrirse en una casa vacía.",
      "El tiempo pasa sin pedir permiso. Cambia las calles, nos cambia la voz, nos enseña nombres nuevos para la tristeza. A veces pienso en todo lo que no alcanzamos a decir y me asusta que un día los recuerdos pierdan sus bordes.",
      "Entonces recuerdo esto: no tenemos que vencer los años. Basta con estar presentes en ellos. Con cuidar lo que aún late, con volver a preguntar cómo estuvo tu día, con elegirnos incluso cuando elegir requiere valor."
    ],
    signoff: "Sin prometer detener los relojes,",
    signature: "prometo caminar contigo"
  },
  {
    date: "8 de febrero de 2025",
    title: "Siempre encontrarte",
    accent: "encontrarte",
    paragraphs: [
      "A ti, dondequiera que estés:",
      "Hay días en que me pierdo hasta en las calles que conozco. Camino con los bolsillos llenos de preguntas y vuelvo a casa creyendo que algo de mí quedó atrás.",
      "Pero basta una memoria tuya —la manera en que pronunciabas mi nombre cuando querías que me quedara— para encontrar el camino. No es magia: es que el amor, cuando fue verdadero, deja pequeñas luces en los sitios por donde pasamos.",
      "Si la vida nos cambia la dirección otra vez, no voy a buscarte en los mapas. Voy a buscarte en lo que construimos: en la ternura que aprendimos, en el perdón que nos debemos, en la parte de mí que todavía sabe reconocerte."
    ],
    signoff: "Con los ojos puestos en el horizonte,",
    signature: "siempre sabré volver"
  },
  {
    date: "Hoy, y cada vez que haga falta",
    title: "Desafiando el destino",
    accent: "el destino",
    paragraphs: [
      "Mi amor:",
      "Esta es la última carta de este cuaderno, pero no de lo que siento. He escrito sobre el comienzo, la ausencia, el temor y el camino de regreso. En cada página estabas tú, incluso cuando no sabía cómo nombrarte.",
      "No sé qué traerán los días ni cuánto espacio habrá entre nosotros. No puedo pedirle al mundo que sea sencillo. Solo puedo ofrecerte esto: una presencia que no se rinde a la primera noche larga, una voz que te recuerde que no tienes que atravesarlo todo a solas.",
      "Si el destino insiste en separarnos, que nos encuentre caminando hacia el mismo lugar. Y si alguna vez olvidamos el camino, abramos estas páginas. Aquí dejamos una luz encendida."
    ],
    signoff: "Con todo lo que fui, con todo lo que soy,",
    signature: "me quedo contigo"
  }
];

const cover = document.querySelector("#cover");
const letterPage = document.querySelector("#letter");
const letterContent = document.querySelector("#letter-content");
const ending = document.querySelector("#ending");
const controls = document.querySelector("#reader-controls");
const startButton = document.querySelector("#start-reading");
const restartButton = document.querySelector("#restart-reading");
const previousButton = document.querySelector("#previous");
const nextButton = document.querySelector("#next");
const progressLabel = document.querySelector("#progress-label");
const progressTrack = document.querySelector("#progress-track");
const progressFill = document.querySelector("#progress-fill");
const pageDots = document.querySelector("#page-dots");
const musicToggle = document.querySelector("#music-toggle");
const musicLabel = document.querySelector("#music-label");
const keyboardHint = document.querySelector("#keyboard-hint");

let currentPage = -1;
let audioContext;
let ambientNodes = [];

letters.forEach((_, index) => {
  const dot = document.createElement("button");
  dot.className = "page-dot";
  dot.type = "button";
  dot.setAttribute("aria-label", `Ir a la carta ${index + 1}`);
  dot.addEventListener("click", () => showPage(index));
  pageDots.append(dot);
});

function renderLetter(index) {
  const letter = letters[index];
  const titleStart = letter.title.indexOf(letter.accent);
  const titleEnd = titleStart + letter.accent.length;
  const title = `${letter.title.slice(0, titleStart)}<em>${letter.accent}</em>${letter.title.slice(titleEnd)}`;
  letterContent.innerHTML = `
    <div class="letter-meta"><span>${letter.date}</span><span class="letter-index">No. 0${index + 1}</span></div>
    <h2 id="letter-title">${title}</h2>
    <div class="letter-body">${letter.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}</div>
    <p class="letter-signoff">${letter.signoff}<strong>${letter.signature}</strong></p>
    <span class="postmark" aria-hidden="true">CON TODO<br>MI CARIÑO<br>✳</span>
  `;
}

function showPage(index) {
  if (index < -1 || index > letters.length) return;
  currentPage = index;
  cover.hidden = index !== -1;
  letterPage.hidden = index < 0 || index >= letters.length;
  ending.hidden = index !== letters.length;
  controls.hidden = index < 0 || index >= letters.length;
  keyboardHint.hidden = index < 0 || index >= letters.length;

  if (index >= 0 && index < letters.length) {
    renderLetter(index);
    progressLabel.textContent = `Carta ${index + 1} de ${letters.length}`;
    progressFill.style.width = `${((index + 1) / letters.length) * 100}%`;
    progressTrack.setAttribute("aria-valuenow", String(index + 1));
    previousButton.disabled = index === 0;
    nextButton.innerHTML = index === letters.length - 1
      ? 'Finalizar <span aria-hidden="true">→</span>'
      : 'Siguiente <span aria-hidden="true">→</span>';
    pageDots.querySelectorAll(".page-dot").forEach((dot, dotIndex) => {
      if (dotIndex === index) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
  }

  const activePage = index === -1 ? cover : index === letters.length ? ending : letterPage;
  activePage.classList.remove("page-turn");
  void activePage.offsetWidth;
  activePage.classList.add("page-turn");
  document.querySelector(".book").focus({ preventScroll: true });
}

function advance() {
  if (currentPage < letters.length) showPage(currentPage + 1);
}
function goBack() {
  if (currentPage > 0) showPage(currentPage - 1);
  else if (currentPage === letters.length) showPage(letters.length - 1);
}

startButton.addEventListener("click", () => showPage(0));
restartButton.addEventListener("click", () => showPage(0));
previousButton.addEventListener("click", goBack);
nextButton.addEventListener("click", advance);

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.target.matches("button, a, input, textarea, select")) return;
  if (event.key === "ArrowRight" && currentPage >= 0) advance();
  if (event.key === "ArrowLeft") goBack();
});

let touchStartX = 0;
let touchStartY = 0;
const book = document.querySelector(".book");
book.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
  touchStartY = event.changedTouches[0].clientY;
}, { passive: true });
book.addEventListener("touchend", (event) => {
  const deltaX = event.changedTouches[0].clientX - touchStartX;
  const deltaY = event.changedTouches[0].clientY - touchStartY;
  if (Math.abs(deltaX) < 55 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
  if (deltaX < 0 && currentPage >= 0) advance();
  if (deltaX > 0) goBack();
}, { passive: true });

function stopAmbientMusic() {
  ambientNodes.forEach((node) => {
    try { node.stop(); } catch (error) { if (error.name !== "InvalidStateError") throw error; }
  });
  ambientNodes = [];
  if (audioContext && audioContext.state !== "closed") audioContext.close();
  audioContext = undefined;
  musicToggle.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "Encender música";
}

async function startAmbientMusic() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    musicLabel.textContent = "Música no disponible";
    return;
  }
  audioContext = new AudioContextClass();
  await audioContext.resume();
  const master = audioContext.createGain();
  master.gain.value = 0.035;
  master.connect(audioContext.destination);
  [110, 164.81, 220].forEach((frequency, index) => {
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    gain.gain.value = index === 0 ? 0.55 : 0.2;
    oscillator.connect(gain);
    gain.connect(master);
    oscillator.start();
    ambientNodes.push(oscillator);
  });
  musicToggle.setAttribute("aria-pressed", "true");
  musicLabel.textContent = "Apagar música";
}

musicToggle.addEventListener("click", async () => {
  if (musicToggle.getAttribute("aria-pressed") === "true") {
    stopAmbientMusic();
    return;
  }
  try {
    await startAmbientMusic();
  } catch (error) {
    stopAmbientMusic();
    musicLabel.textContent = "No se pudo iniciar";
    console.error("No se pudo iniciar la música ambiental.", error);
  }
});
