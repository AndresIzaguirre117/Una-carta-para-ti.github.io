// ============================================================
//  CANCIÓN DE SPOTIFY
//  Pega aquí el enlace de la canción (Spotify > ••• > Compartir
//  > Copiar enlace de la canción). Puedes agregar las que quieras.
//  Funciona también con álbumes, playlists y artistas.
// ============================================================
const SONGS = [
  { title: "Hoy es tu cumpleaños", artist: "El Payaso Plim Plim", link: "https://open.spotify.com/track/30KoOMWG6kl1JXilibr1CH" },
];

// Color de fondo del código (hex sin #) y color de las barras: "black" o "white"
const CODE_BG = "FFFDFB";
const CODE_BARS = "black";

function renderSongs() {
  const box = document.getElementById("songs");
  const items = SONGS.map((s) => {
    const m = String(s.link).match(/(track|album|playlist|artist)[/:]([A-Za-z0-9]{22})/);
    if (!m) return null;
    const [, type, id] = m;
    const img = `https://scannables.scdn.co/uri/plain/svg/${CODE_BG}/${CODE_BARS}/640/spotify:${type}:${id}`;
    return { ...s, url: `https://open.spotify.com/${type}/${id}`, img };
  }).filter(Boolean);

  if (!items.length) return;

  items.forEach((s) => {
    const a = document.createElement("a");
    a.className = "song-card";
    a.href = s.url;
    a.target = "_blank";
    a.rel = "noopener";

    const name = document.createElement("div");
    name.className = "song-name";
    name.textContent = s.title || "Una canción para usted";
    a.appendChild(name);

    if (s.artist) {
      const artist = document.createElement("div");
      artist.className = "song-artist";
      artist.textContent = s.artist;
      a.appendChild(artist);
    }

    const code = document.createElement("img");
    code.className = "song-code";
    code.src = s.img;
    code.alt = `Código de Spotify de ${s.title || "la canción"}`;
    code.loading = "lazy";
    code.addEventListener("error", () => code.remove());
    a.appendChild(code);

    const hint = document.createElement("div");
    hint.className = "song-hint";
    hint.textContent = "Escaneela o toque para abrir Spotify";
    a.appendChild(hint);

    box.appendChild(a);
  });
  box.hidden = false;
}

renderSongs();

// ---------- Confeti ----------
const CONFETTI_COLORS = ["#f4b9c4", "#e8a3ae", "#c97987", "#fbd9df", "#f6dca8", "#fffdfb"];
let confettiTimer;

function launchConfetti() {
  const old = document.querySelector(".confetti");
  if (old) old.remove();
  clearTimeout(confettiTimer);

  const layer = document.createElement("div");
  layer.className = "confetti";
  layer.setAttribute("aria-hidden", "true");

  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("i");
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
    piece.style.setProperty("--d", (3 + Math.random() * 2.5).toFixed(2) + "s");
    piece.style.setProperty("--delay", (Math.random() * 0.9).toFixed(2) + "s");
    piece.style.setProperty("--x", Math.round(Math.random() * 160 - 80) + "px");
    piece.style.setProperty("--r", Math.round(360 + Math.random() * 540) + "deg");
    layer.appendChild(piece);
  }

  document.body.appendChild(layer);
  confettiTimer = setTimeout(() => layer.remove(), 7000);
}

const scene = document.querySelector(".scene");
const replayButton = document.getElementById("replay");

// El confeti sale justo cuando aparece el saludo dentro del corazón.
setTimeout(launchConfetti, 2600);

if (scene && replayButton) {
  replayButton.addEventListener("click", () => {
    // Reinicia las animaciones CSS para volver a dibujar el corazón.
    scene.classList.remove("replaying");
    void scene.offsetWidth;
    scene.classList.add("replaying");
    setTimeout(launchConfetti, 2600);
  });
}

if (scene) {
  scene.addEventListener("animationend", (event) => {
    if (event.animationName === "greetingIn") {
      scene.classList.remove("replaying");
    }
  });
}
