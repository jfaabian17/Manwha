// ==========================================
// SISTEMA DE 11 EASTER EGGS + RUTA SECRETA
// Ruta: #home/#eastereggs
// ==========================================
(function () {
  const STORAGE_KEY = "manwha_easter_eggs_v1";
  const TOTAL_SECRETOS = 11;
  const PIN_SECRETO_CUPONERA = "1142718510";

  // ✏️ ZONAS EXACTAS EN PORCENTAJE (0 a 1) SOBRE CADA IMAGEN
  // Puedes escribir Secretos.debugZonas() en la consola (F12) para ver los cuadros verdes en vivo y ajustarlos
const ZONAS_SECRETAS = {
    ban: { xMin: 0.30, xMax: 0.48, yMin: 0.82, yMax: 1.0 },
    taeju: { xMin: 0.55, xMax: 0.68, yMin: 0.84, yMax: 1.0 },
    pagina8: { xMin: 0.0, xMax: 0.46, yMin: 0.47, yMax: 0.95 }
  };

  const KONAMI = [
    "arrowup", "arrowup", "arrowdown", "arrowdown",
    "arrowleft", "arrowright", "arrowleft", "arrowright",
    "b", "a"
  ];

  let encontrados = cargarProgreso();
  let toastTimer = null;
  let debugActivo = false;

  function cargarProgreso() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch {
      return [];
    }
  }

  function guardarProgreso() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(encontrados));
    } catch {}
  }

  function contar() {
    return encontrados.length;
  }

  function textoProgreso() {
    return contar() >= TOTAL_SECRETOS
      ? `Easter Eggs • ${TOTAL_SECRETOS}/${TOTAL_SECRETOS} ✨`
      : `Bloqueado • ${contar()}/${TOTAL_SECRETOS}`;
  }

  function mostrarToast(texto, esCompleto = false) {
    let el = document.getElementById("secretToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "secretToast";
      el.className = "secret-toast";
      document.body.appendChild(el);
    }

    el.className = "secret-toast" + (esCompleto ? " completo" : "");
    el.innerHTML = `
      <span>${texto}</span>
      <span class="secret-toast-count">${contar()} / ${TOTAL_SECRETOS}</span>
    `;

    requestAnimationFrame(() => el.classList.add("visible"));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove("visible");
    }, esCompleto ? 6000 : 3800);
  }

  function desbloquear(id) {
    if (encontrados.includes(id)) {
      mostrarToast("Ya encontraste este secreto ✨", contar() >= TOTAL_SECRETOS);
      return;
    }

    encontrados.push(id);
    guardarProgreso();

    const n = contar();
    if (n >= TOTAL_SECRETOS) {
      mostrarToast("👑 ¡Completaste todos! Ya puedes abrir la ruta secreta", true);
    } else {
      mostrarToast("✨ ¡Secreto encontrado!", false);
    }
  }

  function dentroDeZona(e, el, zona) {
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    return rx >= zona.xMin && rx <= zona.xMax && ry >= zona.yMin && ry <= zona.yMax;
  }

  // ==========================================
  // 1. MANTENER PRESIONADO SHUSHU / I LOVE YOU
  // ==========================================
  function iniciarMusicaHold() {
    let timer = null;
    let bloquearClick = false;

    const cancelar = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    };

    document.addEventListener("pointerdown", (e) => {
      const btn = e.target.closest("#toggleMusicBtn");
      if (!btn) return;
      cancelar();
      timer = setTimeout(() => {
        timer = null;
        bloquearClick = true;
        desbloquear("musica_hold");
      }, 1400);
    });

    document.addEventListener("pointerup", cancelar);
    document.addEventListener("pointercancel", cancelar);
    document.addEventListener("pointermove", (e) => {
      if (timer && !e.target.closest("#toggleMusicBtn")) cancelar();
    });

    document.addEventListener("click", (e) => {
      if (bloquearClick && e.target.closest("#toggleMusicBtn")) {
        bloquearClick = false;
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    }, true);
  }

  // ==========================================
  // 2 Y 3. CÓDIGO KONAMI + "TE AMO" ESTILO GTA
  // ==========================================
  function iniciarTeclado() {
    let bufferKonami = [];
    let bufferGta = "";

    window.addEventListener("keydown", (e) => {
      const tag = (e.target?.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || e.target?.isContentEditable) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const k = (e.key || "").toLowerCase();

      // Código Konami
      bufferKonami.push(k);
      if (bufferKonami.length > KONAMI.length) bufferKonami.shift();
      if (
        bufferKonami.length === KONAMI.length &&
        KONAMI.every((tecla, i) => bufferKonami[i] === tecla)
      ) {
        bufferKonami = [];
        desbloquear("konami");
      }

      // "te amo" (con espacio incluido)
      if (k.length === 1) {
        if (k === " " && bufferGta.endsWith("te")) {
          e.preventDefault(); // Evita que la página salte hacia abajo al poner el espacio
        }
        bufferGta = (bufferGta + k).slice(-20);
        if (bufferGta.endsWith("te amo")) {
          bufferGta = "";
          desbloquear("gta_te_amo");
        }
      }
    });
  }

  // ==========================================
  // 4, 5, 6, 7, 8 Y 11. CLICS Y PIN EN CUPONERA
  // ==========================================
  function iniciarClicksYCuponera() {
    // Intercepta el clic en Ban, Taeju y el PIN de Cuponera en fase de captura
    document.addEventListener("click", (e) => {
      const hash = (window.location.hash || "#home").toLowerCase();
      const dialogoActivo = document.getElementById("textoPersonajeCentro")?.classList.contains("activo");

      // #6: Zona específica en Ban (Sub 2, con diálogo abierto)
      if (
        e.target?.id === "personajeDer" &&
        document.body.classList.contains("modo-sub2") &&
        dialogoActivo &&
        dentroDeZona(e, e.target, ZONAS_SECRETAS.ban)
      ) {
        e.stopImmediatePropagation();
        desbloquear("ban_zona");
        return;
      }

      // #12: Zona específica en Taeju (Sub 5, con diálogo abierto)
      if (
        e.target?.id === "personajeIzq" &&
        document.body.classList.contains("modo-sub5") &&
        dialogoActivo &&
        dentroDeZona(e, e.target, ZONAS_SECRETAS.taeju)
      ) {
        e.stopImmediatePropagation();
        desbloquear("taeju_zona");
        return;
      }

      // #4: Pulsar badge "Home" en el menú principal
      const badge = e.target.closest(".card-badge");
      if (
        badge &&
        document.body.classList.contains("modo-hub") &&
        badge.textContent.trim().toLowerCase() === "home"
      ) {
        desbloquear("home_badge");
        return;
      }

      // #7: Pulsar ilustración izquierda de la página 8 (Sub 3, hoja por hoja o cascada)
      const imgCarta = e.target.closest(".sub3-page-img");
      if (imgCarta && document.body.classList.contains("modo-sub3")) {
        const src = (imgCarta.getAttribute("src") || "").toLowerCase();
        const alt = (imgCarta.getAttribute("alt") || "").toLowerCase();
        if (src.endsWith("/8.png") || alt.startsWith("página 8 ")) {
          if (dentroDeZona(e, imgCarta, ZONAS_SECRETAS.pagina8)) {
            desbloquear("carta_pag8");
            return;
          }
        }
      }

      // #9: Pulsar "Mi liar" en la tabla Tú vs Yo (Sub 6)
      const celda = e.target.closest(".sub6-cell");
      if (
        celda &&
        document.body.classList.contains("modo-sub6") &&
        celda.textContent.trim().toLowerCase() === "mi liar"
      ) {
        desbloquear("mi_liar");
        return;
      }

      // #8: Botón "Entrar" en Panel de Fabián (solo en #cuponera / #sub4)
      const btn = e.target.closest("button");
      if (
        btn &&
        (hash === "#cuponera" || hash === "#sub4") &&
        btn.textContent.trim().toLowerCase() === "entrar"
      ) {
        const inputs = document.querySelectorAll("#mainCard input");
        for (const inp of inputs) {
          if (inp.value.trim() === PIN_SECRETO_CUPONERA) {
            e.preventDefault();
            e.stopImmediatePropagation();
            inp.value = "";
            desbloquear("pin_cuponera");
            return;
          }
        }
      }
    }, true);

    // También permite validar el PIN secreto con la tecla Enter en #cuponera
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      const hash = (window.location.hash || "").toLowerCase();
      if (hash !== "#cuponera" && hash !== "#sub4") return;
      if (e.target?.tagName === "INPUT" && e.target.value.trim() === PIN_SECRETO_CUPONERA) {
        e.preventDefault();
        e.stopImmediatePropagation();
        e.target.value = "";
        desbloquear("pin_cuponera");
      }
    }, true);
  }

  // ==========================================
  // 9. PIXEL ART 8x8 EN TABLERO DE AJEDREZ
  // ==========================================
  function luminanciaHex(hex) {
    const h = String(hex || "").replace("#", "");
    if (h.length !== 6) return -1;
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }

  function revisarPixelArt(size, pixeles) {
    if (size !== 8 || !Array.isArray(pixeles) || pixeles.length !== 64) return;

    const c0 = String(pixeles[0]).toLowerCase();
    const c1 = String(pixeles[1]).toLowerCase();
    if (c0 === c1) return;

    const lum0 = luminanciaHex(c0);
    const lum1 = luminanciaHex(c1);
    const contrasteValido =
      (lum0 <= 80 && lum1 >= 200) || (lum1 <= 80 && lum0 >= 200);
    if (!contrasteValido) return;

    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 8; x++) {
        const esperado = (x + y) % 2 === 0 ? c0 : c1;
        if (String(pixeles[y * 8 + x]).toLowerCase() !== esperado) return;
      }
    }

    desbloquear("pixel_ajedrez");
  }

  // ==========================================
  // 10. VELAS EN ORDEN 1-4-2-5-3 (IZQ->DER O DER->IZQ)
  // ==========================================
  function revisarVelas(ordenIndices) {
    if (!Array.isArray(ordenIndices) || ordenIndices.length !== 5) return;
    const seq = ordenIndices.join("");
    if (seq === "03142" || seq === "41302") {
      desbloquear("velas_14253");
    }
  }

  // ==========================================
  // PANTALLA #home/#eastereggs (BLOQUEADA / DESBLOQUEADA)
  // ==========================================
  function renderPantalla(ctx) {
    const { esc, botonVolverHomeHtml, vincularBotonVolverHome, navegarA, t } = ctx;
    const card = document.getElementById("mainCard");
    if (!card) return;

    const n = contar();
    const pct = Math.round((n / TOTAL_SECRETOS) * 100);
    const desbloqueado = n >= TOTAL_SECRETOS;

    if (!desbloqueado) {
      card.innerHTML = `
        <div class="card-progress-track">
          <div class="card-progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="card-anim">
          ${botonVolverHomeHtml()}
          <span class="card-badge">Acceso restringido</span>
          <h2 class="card-title">Ruta Secreta 🔒</h2>

          <div class="secret-gate-box">
            <div class="secret-gate-icon" aria-hidden="true">🔒</div>
            <div class="secret-gate-counter">${n} / ${TOTAL_SECRETOS}</div>
            <div class="secret-gate-bar">
              <div class="secret-gate-bar-fill" style="width:${pct}%"></div>
            </div>
            <p class="secret-gate-text">
              Todavía te faltan <strong>${TOTAL_SECRETOS - n}</strong> secretos por encontrar para abrir esta página.
            </p>
          </div>

          <button type="button" id="btnSecretosHome" class="secondary" style="width:100%;">
            ${esc(t("hub.volver"))}
          </button>
        </div>
      `;
    } else {
      // ✏️ AQUÍ DESPUÉS PUEDES PONER TU SORPRESA FINAL CUANDO DECIDAS QUÉ IRÁ
      card.innerHTML = `
        <div class="card-progress-track">
          <div class="card-progress-fill" style="width:100%"></div>
        </div>
        <div class="card-anim">
          ${botonVolverHomeHtml()}
          <span class="card-badge">Desbloqueado • ${TOTAL_SECRETOS}/${TOTAL_SECRETOS}</span>
          <h2 class="card-title">¡Lo lograste, mi princesa! 👑</h2>

          <div class="secret-gate-box">
            <div class="secret-gate-icon" aria-hidden="true">✨</div>
            <div class="secret-gate-counter">${TOTAL_SECRETOS} / ${TOTAL_SECRETOS}</div>
            <p class="secret-gate-text">
              Encontraste todos los secretos escondidos entre el regalo y la página.
            </p>
          </div>

          <button type="button" id="btnSecretosHome" class="secondary" style="width:100%;">
            ${esc(t("hub.volver"))}
          </button>
        </div>
      `;
    }

    vincularBotonVolverHome();
    document.getElementById("btnSecretosHome")?.addEventListener("click", () => navegarA("#home"));
  }

  // ==========================================
  // AVISO DISCRETO EN MÓVIL + UTILIDADES DEBUG
  // ==========================================
  function iniciarAvisoMovil() {
    if (document.getElementById("pcOnlyBanner")) return;
    const banner = document.createElement("div");
    banner.id = "pcOnlyBanner";
    banner.className = "pc-only-banner";
    banner.innerHTML = `
      <span>💻 Psst: abre esta página en PC para ver los personajes y activar todos los secretos :3</span>
      <button type="button" id="btnCerrarPcBanner">OK</button>
    `;
    document.body.appendChild(banner);
    document.getElementById("btnCerrarPcBanner")?.addEventListener("click", () => banner.remove());
  }

  function actualizarCajasDebug() {
    document.querySelectorAll(".secret-debug-box").forEach((el) => el.remove());
    if (!debugActivo) return;

    const pintar = (el, zona) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const box = document.createElement("div");
      box.className = "secret-debug-box";
      box.style.left = `${r.left + r.width * zona.xMin}px`;
      box.style.top = `${r.top + r.height * zona.yMin}px`;
      box.style.width = `${r.width * (zona.xMax - zona.xMin)}px`;
      box.style.height = `${r.height * (zona.yMax - zona.yMin)}px`;
      document.body.appendChild(box);
    };

    if (document.body.classList.contains("modo-sub2")) {
      pintar(document.getElementById("personajeDer"), ZONAS_SECRETAS.ban);
    }
    if (document.body.classList.contains("modo-sub5")) {
      pintar(document.getElementById("personajeIzq"), ZONAS_SECRETAS.taeju);
    }
    if (document.body.classList.contains("modo-sub3")) {
      document.querySelectorAll(".sub3-page-img").forEach((img) => {
        const src = (img.getAttribute("src") || "").toLowerCase();
        if (src.endsWith("/8.png")) pintar(img, ZONAS_SECRETAS.pagina8);
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    iniciarMusicaHold();
    iniciarTeclado();
    iniciarClicksYCuponera();
    iniciarAvisoMovil();
    window.addEventListener("scroll", actualizarCajasDebug, { passive: true });
    window.addEventListener("resize", actualizarCajasDebug);
  });

  window.Secretos = {
    revisarPixelArt,
    revisarVelas,
    renderPantalla,
    textoProgreso,
    // Comandos útiles en consola (F12) para que tú pruebes:
    ver: () => ({ total: `${contar()}/${TOTAL_SECRETOS}`, encontrados: [...encontrados] }),
    reset: () => {
      encontrados = [];
      guardarProgreso();
      console.log("Progreso de secretos reiniciado a 0/11");
    },
    debugZonas: () => {
      debugActivo = !debugActivo;
      actualizarCajasDebug();
      console.log("Debug de zonas:", debugActivo ? "ACTIVADO (cuadros verdes)" : "DESACTIVADO");
    }
  };
})();