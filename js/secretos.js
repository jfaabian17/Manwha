// ==========================================
// SISTEMA DE 11 EASTER EGGS + RUTA SECRETA
// Ruta: #home/#eastereggs
// ==========================================
(function () {
  const STORAGE_KEY = "manwha_easter_eggs_v1";
  const TOTAL_SECRETOS = 11;
  const PIN_SECRETO_CUPONERA = "1142718510";

const MENSAJE_FINAL = {
    badge: "Secreto final • 11/11",
    titulo: "El final ✨",
    mensaje: "Esto es todo, Mi Princesa.\n\nHasta aquí llega tu regalo de cumpleaños. No me quedan más sorpresas preparadas. Me da curiosidad saber qué estará pasando en los momentos en que leas esto, sabiendo que lo estoy escribiendo en diciembre y que esta página la empecé a escribir en noviembre.\n\n¿Sabes? Esta página empezó como un pequeño gesto de mi parte para preguntarte cuáles eran los productos de skincare que tú querías, pero después de que publicaras en tus estados que querías la línea de cebolla, me cagaste todo el plan. Pero para ese momento ya lo había terminado y me dio lástima borrar la página, así que, en vez de rendirme como hago con el 90 % de mis proyectos, preferí seguir, adaptarme y superar mis límites aquí y ahora, solo por ti, solo para ti. Mi Princesa.\n\nCreo que seguramente este será el único mensaje redactado de esta manera porque, sinceramente, estoy un poco agotado de hacer esto. Llevo un mes con esta página, claro, no todos los días, pero sí llevo demasiado tiempo con esto. Me da pereza saber que aún me falta ver cómo compro tus productos y cómo haré la caja. Sobre todo, me da pereza saber que tengo que hacer como 20 cubos. Sería gracioso que al final cambie de idea y no edite este texto, jaja.\n\nNo lo negaré, a este mensaje le cambié la redacción para que sea más extenso y que solo verlo dé la impresión de que te estoy diciendo demasiadas cosas, cuando realmente ya agoté todas mis ideas. Entre los textos que ya te puse en la página y las cartas que me falta redactarte en tu kit de milagros personalizado, no tengo ni la más mínima idea de cómo lo haré... Pero tal vez eso es lo lindo de ti: nunca sé qué pasará, pero doy por hecho que tú estás ahí. Porque para alguien que creció sin demasiados amigos y como hijo único que solo podía ver pasar los días en soledad y con sus padres, sin esperar nada de nadie, tal vez dar por hecho que seguirás conmigo es uno de los gestos más importantes que puedo tener hacia ti.\n\nTal vez a ti siempre te digo «tal vez» para no sonar tan cursi, a pesar de que amo las cursilerías. Tal vez uno de mis gestos más bonitos es demostrarte cuánto te quiero con estos regalos, dedicando tiempo y dinero, que son para mí las cosas más valiosas que tiene una persona. Porque te dedico mi tiempo y mi dinero sin esperar algo a cambio, sin esperar comprar tu compañía. Solamente lo hago para demostrarte cuánto me importas. No soy tan bueno haciéndolo y por eso aprovecho esta fecha del año para recordártelo: me importas demasiado.\n\nNo lo había notado, estoy escribiendo esto el 27/12, mi mes y tu día. ¡Qué hermoso, ¿no?! Esto no lo había planeado y aun así sucedió, jaja. Como tú, no eres el tipo de cosa o persona que se planea, eres del tipo que simplemente sucede. Y la verdad no podría estar más feliz que con tu compañía. Amo cada gesto tuyo, tus «shi», tus «bro», esa mirada tan única que tienes al burlarte de alguien, esa risa tan inconfundible que tienes, esa forma de hacer escándalo tan característica. Cosas que solo se ven de ti tras pasar mucho tiempo contigo, esas cosas de ti que no todas las personas han visto.\n\nEs triste, ¿sabes? Quería hacer este mensaje mucho más largo, tan largo como el que tú me diste en mi cumpleaños, pero ya me empiezo a quedar sin ideas para alargar innecesariamente ese mensaje, claro. Es gracioso cómo en todo este regalo, desde el momento en que toqué a tu puerta hasta el momento en que me despedí y tu mamá te obligó a darme un abrazo falso de cortesía por un regalo, no dejé mi nombre en ningún lugar. Por más que insistas, creo que será un hábito que jamás dejaré. Me gusta pensar que si algún día olvidas mi nombre, mi rostro y nuestros recuerdos, no puedas recurrir a mis regalos para recordarme. Me gusta saber que si no me conocen, no podrían dar conmigo solo viendo tus regalos. Me gusta pensar que no sabes quién es el único estúpido en todo el maldito mundo capaz de ser tan vago y, a la vez, tan obsesivo como para obligarse a sí mismo a superarse año tras año, para cada vez darte un regalo mejor usando la habilidad de turno que aprendí en estos últimos 10 meses.\n\nMe gusta pensar que tal vez seremos mejores amigos hasta la muerte.\n\nFeliz cumpleaños, Mi Princesa. Espero que la pases genial :3",
    pd: ""
  };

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
function resetearProgreso() {
    encontrados = [];
    guardarProgreso();
    mostrarToast("Progreso reiniciado", false);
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
    const { esc, parrafoHtml, botonVolverHomeHtml, vincularBotonVolverHome, navegarA, t } = ctx;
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

          <div class="secret-gate-box">
            <div class="secret-gate-icon" aria-hidden="true">🔒</div>
            <h2 class="card-title" style="margin-bottom:8px;">Sigue buscando</h2>
            <div class="secret-gate-counter">${n} / ${TOTAL_SECRETOS}</div>
          </div>

          <button type="button" id="btnSecretosHome" class="secondary" style="width:100%;">
            ${esc(t("hub.volver"))}
          </button>
          <button type="button" id="btnResetSecretos" class="secondary" style="width:100%;margin-top:10px;opacity:0.85;">
            Reiniciar secretos (0/${TOTAL_SECRETOS})
          </button>
        </div>
      `;
    } else {
      card.innerHTML = `
        <div class="card-progress-track">
          <div class="card-progress-fill" style="width:100%"></div>
        </div>
        <div class="card-anim">
          ${botonVolverHomeHtml()}
          <span class="card-badge">${esc(MENSAJE_FINAL.badge)}</span>
          <h2 class="card-title">${esc(MENSAJE_FINAL.titulo)}</h2>

          <div class="secret-final-card">
            <p class="secret-final-text">${parrafoHtml(MENSAJE_FINAL.mensaje)}</p>
            ${
              MENSAJE_FINAL.pd
                ? `<p class="secret-final-pd">${esc(MENSAJE_FINAL.pd)}</p>`
                : ""
            }
          </div>

          <button type="button" id="btnSecretosHome" class="secondary" style="width:100%;">
            ${esc(t("hub.volver"))}
          </button>
          <button type="button" id="btnResetSecretos" class="secondary" style="width:100%;margin-top:10px;opacity:0.85;">
            Reiniciar secretos (0/${TOTAL_SECRETOS})
          </button>
        </div>
      `;
    }

    vincularBotonVolverHome();
    document.getElementById("btnSecretosHome")?.addEventListener("click", () => navegarA("#home"));
    document.getElementById("btnResetSecretos")?.addEventListener("click", () => {
      if (!window.confirm("¿Reiniciar el contador de secretos a 0/11?")) return;
      resetearProgreso();
      renderPantalla(ctx);
      window.actualizarProgreso?.();
    });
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
    estaDesbloqueado: () => contar() >= TOTAL_SECRETOS,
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