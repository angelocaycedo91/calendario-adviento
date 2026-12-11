document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "calendario_adviento_boutique_v1";
  let openedDays = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");

  const introScene = document.getElementById("intro-scene");
  const calendarScene = document.getElementById("calendar-scene");
  const mainGiftBox = document.getElementById("main-gift-box");
  const openCalendarBtn = document.getElementById("open-calendar-btn");
  const miniBoxesGrid = document.getElementById("mini-boxes-grid");
  const adventCase = document.getElementById("advent-case");
  const resetBtn = document.getElementById("reset-btn");

  // Modal
  const modal = document.getElementById("letter-modal");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const modalPhoto = document.getElementById("modal-photo");
  const modalDayLabel = document.getElementById("modal-day-label");
  const modalDate = document.getElementById("modal-date");
  const modalTitle = document.getElementById("modal-title");
  const modalMessage = document.getElementById("modal-message");

  // ================= 1. DESTELLOS BOKEH Y PARTÍCULAS DORADAS =================
  function initBokeh() {
    const container = document.getElementById("bokeh-container");
    const colors = ["#fff0bd", "#f5c6cf", "#e6b85c", "#ffdbe2"];
    for (let i = 0; i < 32; i++) {
      const dot = document.createElement("div");
      dot.className = "bokeh";
      const size = Math.random() * 26 + 8;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.left = `${Math.random() * 100}%`;
      dot.style.top = `${Math.random() * 85}%`;
      dot.style.background = colors[Math.floor(Math.random() * colors.length)];
      dot.style.setProperty("--dur", `${(Math.random() * 3.5 + 2.5).toFixed(1)}s`);
      dot.style.animationDelay = `${(Math.random() * 3).toFixed(1)}s`;
      container.appendChild(dot);
    }
  }

  function initSnow() {
    const canvas = document.getElementById("snow-canvas");
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakes = Array.from({ length: 85 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.5 + 0.8,
      speedY: Math.random() * 0.75 + 0.3,
      speedX: (Math.random() - 0.5) * 0.35,
      gold: Math.random() > 0.65,
      opacity: Math.random() * 0.65 + 0.25
    }));

    function animate() {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.gold
          ? `rgba(255, 232, 163, ${f.opacity})`
          : `rgba(255, 245, 247, ${f.opacity})`;
        ctx.fill();

        f.y += f.speedY;
        f.x += f.speedX;
        if (f.y > height) {
          f.y = -5;
          f.x = Math.random() * width;
        }
      }
      requestAnimationFrame(animate);
    }

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    animate();
  }

  // ================= 2. CAJITA MUSICAL NAVIDEÑA (WEB AUDIO API) =================
  let audioCtx = null;
  let isPlayingMusic = false;
  let musicTimer = null;
  const musicToggleBtn = document.getElementById("music-toggle");

  const melody = [
    { f: 392.0, d: 0.6 }, { f: 440.0, d: 0.3 }, { f: 392.0, d: 0.45 }, { f: 329.63, d: 0.9 },
    { f: 392.0, d: 0.6 }, { f: 440.0, d: 0.3 }, { f: 392.0, d: 0.45 }, { f: 329.63, d: 0.9 },
    { f: 587.33, d: 0.6 }, { f: 587.33, d: 0.45 }, { f: 493.88, d: 0.9 },
    { f: 523.25, d: 0.6 }, { f: 523.25, d: 0.45 }, { f: 392.0, d: 0.9 }
  ];

  function playMusicBoxLoop() {
    if (!isPlayingMusic) return;
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    let time = audioCtx.currentTime + 0.05;
    melody.forEach((note) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(note.f, time);

      gain.gain.setValueAtTime(0.001, time);
      gain.gain.exponentialRampToValueAtTime(0.055, time + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + note.d + 0.4);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(time);
      osc.stop(time + note.d + 0.45);
      time += note.d + 0.08;
    });

    const totalMs = melody.reduce((acc, n) => acc + (n.d + 0.08) * 1000, 0) + 800;
    musicTimer = setTimeout(playMusicBoxLoop, totalMs);
  }

  musicToggleBtn.addEventListener("click", () => {
    isPlayingMusic = !isPlayingMusic;
    const iconSpan = musicToggleBtn.querySelector(".icon");
    if (isPlayingMusic) {
      iconSpan.textContent = "🎵";
      playMusicBoxLoop();
    } else {
      iconSpan.textContent = "🔇";
      clearTimeout(musicTimer);
    }
  });

  // ================= 3. APERTURA DE LA CAJA PRINCIPAL =================
  openCalendarBtn.addEventListener("click", () => {
    openCalendarBtn.disabled = true;
    mainGiftBox.classList.add("opening");

    if (typeof confetti === "function") {
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.58 },
        colors: ["#f5d882", "#fff0bd", "#ecc9cf", "#ffffff"]
      });
    }

    setTimeout(() => {
      introScene.style.opacity = "0";
      introScene.style.transform = "scale(1.12)";
    }, 850);

    setTimeout(() => {
      introScene.classList.add("hidden-scene");
      calendarScene.classList.remove("hidden-scene");
      resetBtn.classList.remove("hidden");
    }, 1450);
  });

  // Efecto inclinación 3D sutil en el estuche al mover el ratón
  if (adventCase) {
    adventCase.addEventListener("mousemove", (e) => {
      const rect = adventCase.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      adventCase.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    adventCase.addEventListener("mouseleave", () => {
      adventCase.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }

  // ================= 4. DISEÑO BOUTIQUE DE LOS 24 CAJONES ASIMÉTRICOS =================
  // Configuración visual inspirada en tu foto de referencia: cajones anchos, altos y con arte gold foil
  const drawerDesigns = {
    1:  { span: "",          style: "style-pink",  art: "🎀", phrase: "Hora de brillar", ribbon: true },
    2:  { span: "",          style: "style-cream", art: "✦",  phrase: "" },
    3:  { span: "span-tall", style: "style-pink",  art: "🎄", phrase: "Mi cielito" },
    4:  { span: "",          style: "style-cream", art: "✨", phrase: "" },
    5:  { span: "span-tall", style: "style-cream", art: "🔮", phrase: "Tú y yo" },
    6:  { span: "",          style: "style-blush", art: "🎀", phrase: "", ribbon: true },
    7:  { span: "span-wide", style: "style-pink",  art: "♥",  phrase: "Te Amo Muto" },
    8:  { span: "",          style: "style-mauve", art: "✧",  phrase: "" },
    9:  { span: "",          style: "style-pink",  art: "🌙", phrase: "" },
    10: { span: "span-tall", style: "style-mauve", art: "🎀", phrase: "Mi princesita", ribbon: true },
    11: { span: "span-wide", style: "style-blush", art: "✦",  phrase: "Siempre juntos" },
    12: { span: "span-big",  style: "style-mauve", art: "✨", phrase: "Mi Amorcito", ring: true },
    13: { span: "",          style: "style-cream", art: "❄",  phrase: "" },
    14: { span: "span-wide", style: "style-foil",  art: "♥",  phrase: "Eres mi luz" },
    15: { span: "",          style: "style-pink",  art: "✨", phrase: "" },
    16: { span: "span-tall", style: "style-blush", art: "🎄", phrase: "Mi muñequita" },
    17: { span: "",          style: "style-cream", art: "🎀", phrase: "", ribbon: true },
    18: { span: "span-wide", style: "style-pink",  art: "✧",  phrase: "Nuestro álbum" },
    19: { span: "",          style: "style-mauve", art: "♥",  phrase: "" },
    20: { span: "",          style: "style-cream", art: "✨", phrase: "" },
    21: { span: "span-wide", style: "style-blush", art: "🌙", phrase: "Contigo todo" },
    22: { span: "",          style: "style-pink",  art: "✦",  phrase: "" },
    23: { span: "",          style: "style-mauve", art: "🎀", phrase: "", ribbon: true },
    24: { span: "span-wide", style: "style-foil",  art: "🎄", phrase: "Feliz Navidad ♥", ring: true }
  };

  function renderDrawers() {
    miniBoxesGrid.innerHTML = "";
    CARTAS_ADVIENTO.forEach((item) => {
      const cfg = drawerDesigns[item.dia] || { span: "", style: "style-pink", art: "✨", phrase: "" };
      const isOpened = openedDays.includes(item.dia);

      const slot = document.createElement("div");
      slot.className = `drawer-slot ${cfg.span}`;

      const drawer = document.createElement("div");
      drawer.className = `drawer-front ${cfg.style} ${isOpened ? "opened" : ""}`;
      drawer.setAttribute("role", "button");
      drawer.setAttribute("tabindex", "0");
      drawer.setAttribute("aria-label", `Abrir cajón número ${item.dia}`);

      const numberHTML = cfg.ring
        ? `<div class="circle-foil-ring"><span class="drawer-number">${item.dia}</span></div>`
        : `<span class="drawer-number">${item.dia}</span>`;

      drawer.innerHTML = `
        <div class="drawer-notch"></div>
        ${cfg.ribbon ? '<div class="ribbon-print-v"></div><div class="ribbon-print-h"></div>' : ""}
        ${numberHTML}
        ${cfg.phrase ? `<span class="drawer-phrase">${cfg.phrase}</span>` : `<span class="drawer-art">${cfg.art}</span>`}
      `;

      drawer.addEventListener("click", () => handlePullDrawer(item, drawer));
      drawer.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handlePullDrawer(item, drawer);
        }
      });

      slot.appendChild(drawer);
      miniBoxesGrid.appendChild(slot);
    });
  }

  // ================= 5. DESLIZAR CAJÓN Y ABRIR MODAL =================
  function loadImageWithFallback(imgElement, dayNumber) {
    const extensions = ["jpg", "png", "jpeg", "webp"];
    let attempt = 0;

    function tryNext() {
      if (attempt >= extensions.length) {
        imgElement.src =
          "data:image/svg+xml;charset=UTF-8," +
          encodeURIComponent(
            `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500">
              <rect width="400" height="500" fill="#361c24"/>
              <text x="50%" y="46%" fill="#f5d882" font-family="Georgia, serif" font-size="24" text-anchor="middle">Foto #${dayNumber}</text>
              <text x="50%" y="54%" fill="#f7dce1" font-family="sans-serif" font-size="14" text-anchor="middle">imagenes/${dayNumber}.jpg</text>
            </svg>`
          );
        return;
      }
      const currentExt = extensions[attempt++];
      imgElement.src = `imagenes/${dayNumber}.${currentExt}`;
    }

    imgElement.onerror = tryNext;
    tryNext();
  }

  function handlePullDrawer(item, drawerEl) {
    // Animación 3D de halar el cajón hacia afuera
    drawerEl.classList.add("pulling-out");

    if (!openedDays.includes(item.dia)) {
      openedDays.push(item.dia);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(openedDays));
      drawerEl.classList.add("opened");

      if (typeof confetti === "function") {
        confetti({
          particleCount: 55,
          spread: 65,
          origin: { y: 0.68 },
          colors: ["#f5d882", "#fff0bd", "#ecc9cf", "#d4a24c"]
        });
      }
    }

    setTimeout(() => {
      drawerEl.classList.remove("pulling-out");
      openModal(item);
    }, 360);
  }

  function openModal(item) {
    loadImageWithFallback(modalPhoto, item.dia);
    modalDayLabel.textContent = `Recuerdo #${item.dia}`;
    modalDate.textContent = `Cajón ${item.dia} de 24`;
    modalTitle.textContent = item.titulo;
    modalMessage.textContent = item.mensaje;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  closeModalBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  resetBtn.addEventListener("click", () => {
    openedDays = [];
    localStorage.removeItem(STORAGE_KEY);
    renderDrawers();
  });

  initBokeh();
  initSnow();
  renderDrawers();
});
