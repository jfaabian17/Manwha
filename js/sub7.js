// ==========================================
// MÓDULO SUB 7: SALA DE JUEGOS
// Ahorcado | Pixel Art | Raspa y Gana | Papel Burbuja
// ==========================================
(function () {
  // ✏️ NÚMERO DE WHATSAPP CON INDICATIVO DE COLOMBIA (+57)
  const NUMERO_WHATSAPP = "573163192419";

  // ✏️ EDITA AQUÍ LAS PALABRAS DEL AHORCADO (puedes agregar todas las que quieras)
  const PALABRAS_AHORCADO = [
    { palabra: "PRINCESA", pista: "Tu apodo mas bonito" },
    { palabra: "MASATO", pista: "Bebida que a ti te encanta y a mí no" },
    { palabra: "MI AMOR", pista: "Sara!" },
    { palabra: "CUMPLEAÑOS", pista: "El motivo de toda esta página" },
    { palabra: "OMEGA", pista: "Wendy, Zoe, Aiko, William" },
    { palabra: "PATITO", pista: "El que creo que es mi ultimo apodo" },
    { palabra: "ME DA PAJA", pista: "Mi frase ante cuallquier cosa que conlleve esfuerzo" },
    { palabra: "LO VI EN TIKTOK", pista: "Mi mayor fuente de conocimiento" },
    { palabra: "Sara", pista: "El nombre de la mujer mas hermosa perfecta divina y linda del mundo" }
  ];

  // ✏️ CONFIGURACIÓN DE RASPA Y GANA (raspa1 hasta raspa10 en ./img/)
  const TOTAL_RASPA = 11;
  const RASPA_CARPETA = "./img/";
  const RASPA_EXTENSIONES = [".png", ".jpg", ".jpeg", ".webp"];

  const LETRAS = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("");
  const MAX_ERRORES = 6;
  const PIXEL_SIZES = [8, 16, 32, 64];
  const PALETA_PIXEL = [
    "#0f172a", "#ffffff", "#ef4444", "#f97316",
    "#facc15", "#22c55e", "#06b6d4", "#3b82f6",
    "#a855f7", "#ec4899", "#92400e", "#94a3b8"
  ];
  const TOTAL_BURBUJAS = 36;

  const s7 = {
    tab: "ahorcado", // "ahorcado" | "pixel" | "raspa" | "burbujas"
    // Ahorcado
    indicePalabra: 0,
    usadas: new Set(),
    errores: 0,
    estadoAhorcado: "jugando", // "jugando" | "ganado" | "perdido" | "finalizado"
    ganadas: 0,
    // Pixel Art
    pixelSize: 16,
    colorActual: "#0f172a",
    borrador: false,
    verRejilla: true,
    pixeles: Array(16 * 16).fill("#ffffff"),
    // Raspa y gana (secuencial 1..10)
    raspaIndice: 0,
    raspaRevelada: false,
    // Papel burbuja
    burbujas: Array(TOTAL_BURBUJAS).fill(false),
    totalReventadas: 0,
    sonidoActivo: true
  };

  let ctxActual = null;
  let audioCtx = null;
  let tecladoVinculado = false;

  // Normaliza tildes y mayúsculas conservando la Ñ intacta
  function normalizarTexto(txt) {
    return String(txt || "")
      .toUpperCase()
      .replace(/Ñ/g, "___ENIE___")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/___ENIE___/g, "Ñ");
  }

  function sonarPop() {
    if (!s7.sonidoActivo) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const ahora = audioCtx.currentTime;

      osc.type = "sine";
      osc.frequency.setValueAtTime(480 + Math.random() * 140, ahora);
      osc.frequency.exponentialRampToValueAtTime(140, ahora + 0.065);

      gain.gain.setValueAtTime(0.18, ahora);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.07);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(ahora);
      osc.stop(ahora + 0.075);
    } catch {}
  }

  // ==========================================
  // 1. AHORCADO
  // ==========================================
  function palabraActualObj() {
    return PALABRAS_AHORCADO[s7.indicePalabra] || PALABRAS_AHORCADO[0];
  }

  function reiniciarJuegoAhorcado() {
    s7.indicePalabra = 0;
    s7.usadas = new Set();
    s7.errores = 0;
    s7.ganadas = 0;
    s7.estadoAhorcado = "jugando";
  }

  function avanzarPalabraAhorcado() {
    if (s7.indicePalabra + 1 >= PALABRAS_AHORCADO.length) {
      s7.estadoAhorcado = "finalizado";
    } else {
      s7.indicePalabra += 1;
      s7.usadas = new Set();
      s7.errores = 0;
      s7.estadoAhorcado = "jugando";
    }
  }

  function intentarLetra(letra) {
    if (s7.estadoAhorcado !== "jugando") return;
    const L = normalizarTexto(letra);
    if (!LETRAS.includes(L) || s7.usadas.has(L)) return;

    s7.usadas.add(L);
    const objetivo = normalizarTexto(palabraActualObj().palabra);

    if (!objetivo.includes(L)) {
      s7.errores += 1;
      if (s7.errores >= MAX_ERRORES) {
        s7.estadoAhorcado = "perdido";
      }
    } else {
      const todasAdivinadas = objetivo
        .split("")
        .every((ch) => ch === " " || s7.usadas.has(ch));
      if (todasAdivinadas) {
        s7.estadoAhorcado = "ganado";
        s7.ganadas += 1;
      }
    }

    if (ctxActual) render(ctxActual);
  }

  function htmlTabAhorcado(esc) {
    const total = PALABRAS_AHORCADO.length;

    if (s7.estadoAhorcado === "finalizado") {
      const g = s7.ganadas;
      let emoji = "🎉";
      let mensaje = "¡Nada mal! Siempre podemos echar otra ronda :3";
      if (g === total) {
        emoji = "👑";
        mensaje = "Nunca te ganare en esto vdd?";
      } else if (g >= Math.ceil(total * 0.65)) {
        emoji = "✨";
        mensaje = "Muere de la rabia y lamentate de no tener 9/9";
      } else if (g === 0) {
        emoji = "💀";
        mensaje = "Ni una jaja, pobre.";
      }

      return `
        <div class="sub7-panel sub7-score-screen" id="sub7AhorcadoWrap">
          <div class="sub7-score-emoji" aria-hidden="true">${emoji}</div>
          <span class="sub7-pill gold">Puntuación final</span>
          <div class="sub7-score-big">${g} / ${total}</div>
          <p class="sub7-score-msg">${esc(mensaje)}</p>
          <button type="button" class="primary" id="btnSub7AhorcadoReset" style="width:100%;">
            ↻ Reintentar
          </button>
        </div>
      `;
    }

    const obj = palabraActualObj();
    const objetivo = normalizarTexto(obj.palabra);
    const e = s7.errores;
    const rondaTerminada = s7.estadoAhorcado !== "jugando";
    const esUltima = s7.indicePalabra >= total - 1;

    const slotsHtml = objetivo
      .split("")
      .map((ch) => {
        if (ch === " ") return `<span class="sub7-letter-space"></span>`;
        const mostrar = s7.usadas.has(ch) || s7.estadoAhorcado === "perdido";
        return `<span class="sub7-letter-slot">${mostrar ? esc(ch) : ""}</span>`;
      })
      .join("");

    let banner = "";
    if (s7.estadoAhorcado === "ganado") {
      banner = `<div class="sub7-msg-banner win">🎉 ¡La adivinaste! Como en los viejos tiempos :3</div>`;
    } else if (s7.estadoAhorcado === "perdido") {
      banner = `<div class="sub7-msg-banner lose">💀 Se colgó el muñeco jaja — La palabra era: ${esc(obj.palabra)}</div>`;
    }

    const keysHtml = LETRAS.map((L) => {
      const usada = s7.usadas.has(L);
      const cls = usada ? (objetivo.includes(L) ? " ok" : " bad") : "";
      const disabled = usada || rondaTerminada ? "disabled" : "";
      return `<button type="button" class="sub7-key${cls}" data-letra="${esc(L)}" ${disabled}>${esc(L)}</button>`;
    }).join("");

    return `
      <div class="sub7-panel" id="sub7AhorcadoWrap">
        <div class="sub7-top-row">
          <span class="sub7-pill">Palabra ${s7.indicePalabra + 1} / ${total}</span>
          <span class="sub7-pill gold">Vidas: ${MAX_ERRORES - e} / ${MAX_ERRORES} • Puntos: ${s7.ganadas}</span>
        </div>

        <svg class="sub7-hangman-svg" viewBox="0 0 180 180" aria-hidden="true">
          <line class="poste" x1="20" y1="165" x2="115" y2="165" />
          <line class="poste" x1="50" y1="165" x2="50" y2="20" />
          <line class="poste" x1="50" y1="20" x2="120" y2="20" />
          <line class="poste" x1="120" y1="20" x2="120" y2="42" />
          <circle class="parte${e >= 1 ? " visible" : ""}" cx="120" cy="58" r="16" />
          <line class="parte${e >= 2 ? " visible" : ""}" x1="120" y1="74" x2="120" y2="118" />
          <line class="parte${e >= 3 ? " visible" : ""}" x1="120" y1="86" x2="96" y2="104" />
          <line class="parte${e >= 4 ? " visible" : ""}" x1="120" y1="86" x2="144" y2="104" />
          <line class="parte${e >= 5 ? " visible" : ""}" x1="120" y1="118" x2="100" y2="148" />
          <line class="parte${e >= 6 ? " visible" : ""}" x1="120" y1="118" x2="140" y2="148" />
        </svg>

        <div class="sub7-hint-box">💡 Pista: ${esc(obj.pista)}</div>
        <div class="sub7-word-slots">${slotsHtml}</div>
        ${banner}
        <div class="sub7-keyboard">${keysHtml}</div>

        <div class="nav" style="margin-top:8px;">
          <button type="button" class="secondary" id="btnSub7AhorcadoReset">↻ Reiniciar</button>
          <button type="button" class="primary" id="btnSub7AhorcadoNext" ${rondaTerminada ? "" : "disabled"}>
            ${esUltima ? "Ver puntuación →" : "Siguiente palabra →"}
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================
  // 2. PIXEL ART (8x8 | 16x16 | 32x32 | 64x64)
  // ==========================================
  function crearCanvasExportPixel() {
    const size = s7.pixelSize;
    const escala = 512 / size;
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const c = canvas.getContext("2d");

    s7.pixeles.forEach((col, i) => {
      const x = (i % size) * escala;
      const y = Math.floor(i / size) * escala;
      c.fillStyle = col;
      c.fillRect(x, y, escala, escala);
    });
    return canvas;
  }

  function descargarCanvasPng(canvas, nombre) {
    const link = document.createElement("a");
    link.download = nombre;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function dibujarCanvasPixel(canvas) {
    if (!canvas) return;
    const c = canvas.getContext("2d");
    const size = s7.pixelSize;
    const cell = canvas.width / size;

    for (let i = 0; i < s7.pixeles.length; i++) {
      const x = (i % size) * cell;
      const y = Math.floor(i / size) * cell;
      c.fillStyle = s7.pixeles[i];
      c.fillRect(x, y, cell, cell);
    }

    if (s7.verRejilla) {
      c.beginPath();
      c.strokeStyle = size >= 64 ? "rgba(15, 23, 42, 0.12)" : "rgba(15, 23, 42, 0.16)";
      c.lineWidth = 1;
      for (let i = 1; i < size; i++) {
        const pos = i * cell + 0.5;
        c.moveTo(pos, 0);
        c.lineTo(pos, canvas.height);
        c.moveTo(0, pos);
        c.lineTo(canvas.width, pos);
      }
      c.stroke();
    }
  }

  function htmlTabPixel(esc) {
    const sizesHtml = PIXEL_SIZES.map(
      (n) => `
        <button
          type="button"
          class="sub7-size-btn${s7.pixelSize === n ? " active" : ""}"
          data-pixel-size="${n}">
          ${n}×${n}
        </button>
      `
    ).join("");

    const swatches = PALETA_PIXEL.map(
      (col) => `
        <button
          type="button"
          class="sub7-swatch${!s7.borrador && s7.colorActual.toLowerCase() === col ? " active" : ""}"
          data-pixel-color="${esc(col)}"
          style="background:${esc(col)};"
          aria-label="Color ${esc(col)}"></button>
      `
    ).join("");

    return `
      <div class="sub7-panel">
        <div class="sub7-top-row">
          <span class="sub7-pill">Lienzo ${s7.pixelSize}×${s7.pixelSize}</span>
          <span class="sub7-pill gold">Tamaño</span>
        </div>

        <div class="sub7-size-row">${sizesHtml}</div>

        <div class="sub7-palette">
          ${swatches}
          <input type="color" id="sub7PixelPicker" class="sub7-color-input" value="${esc(s7.colorActual)}" title="Otro color" />
        </div>

        <div class="sub7-pixel-tools">
          <button type="button" class="sub7-tool-btn${!s7.borrador ? " active" : ""}" id="btnSub7PixelLapiz">✏️ Lápiz</button>
          <button type="button" class="sub7-tool-btn${s7.borrador ? " active" : ""}" id="btnSub7PixelBorrador">🧽 Borrador</button>
          <button type="button" class="sub7-tool-btn${s7.verRejilla ? " active" : ""}" id="btnSub7PixelRejilla">▦ Rejilla</button>
          <button type="button" class="sub7-tool-btn" id="btnSub7PixelLimpiar">🗑️ Limpiar</button>
        </div>

        <canvas
          id="sub7PixelCanvas"
          class="sub7-pixel-canvas"
          width="384"
          height="384"></canvas>

        <div class="sub7-pixel-actions">
          <button type="button" class="secondary" id="btnSub7PixelDownload">💾 Descargar PNG</button>
          <button type="button" class="sub7-wa-btn" id="btnSub7PixelWhatsApp">📲 Enviártelo por WhatsApp</button>
        </div>
      </div>
    `;
  }

function vincularPixelArt(card, ctx) {
    const canvas = document.getElementById("sub7PixelCanvas");
    if (!canvas) return;

    dibujarCanvasPixel(canvas);

    let pintando = false;
    let ultimaCelda = null;

    const coordDesdeEvento = (e) => {
      const rect = canvas.getBoundingClientRect();
      const size = s7.pixelSize;
      const x = Math.floor(((e.clientX - rect.left) / rect.width) * size);
      const y = Math.floor(((e.clientY - rect.top) / rect.height) * size);
      return {
        x: Math.max(0, Math.min(size - 1, x)),
        y: Math.max(0, Math.min(size - 1, y))
      };
    };

    const pintarLinea = (x0, y0, x1, y1) => {
      const size = s7.pixelSize;
      const color = s7.borrador ? "#ffffff" : s7.colorActual;
      let dx = Math.abs(x1 - x0);
      let dy = Math.abs(y1 - y0);
      let sx = x0 < x1 ? 1 : -1;
      let sy = y0 < y1 ? 1 : -1;
      let err = dx - dy;
      let cambio = false;

      while (true) {
        const idx = y0 * size + x0;
        if (s7.pixeles[idx] !== color) {
          s7.pixeles[idx] = color;
          cambio = true;
        }
        if (x0 === x1 && y0 === y1) break;
        const e2 = 2 * err;
        if (e2 > -dy) {
          err -= dy;
          x0 += sx;
        }
        if (e2 < dx) {
          err += dx;
          y0 += sy;
        }
      }

      if (cambio) {
        dibujarCanvasPixel(canvas);
        window.Secretos?.revisarPixelArt(s7.pixelSize, s7.pixeles);
      }
    };

    canvas.addEventListener("pointerdown", (e) => {
      pintando = true;
      canvas.setPointerCapture?.(e.pointerId);
      const p = coordDesdeEvento(e);
      pintarLinea(p.x, p.y, p.x, p.y);
      ultimaCelda = p;
    });

    canvas.addEventListener("pointermove", (e) => {
      if (!pintando) return;
      const p = coordDesdeEvento(e);
      if (ultimaCelda) {
        pintarLinea(ultimaCelda.x, ultimaCelda.y, p.x, p.y);
      } else {
        pintarLinea(p.x, p.y, p.x, p.y);
      }
      ultimaCelda = p;
    });

    const soltar = () => {
      pintando = false;
      ultimaCelda = null;
    };
    canvas.addEventListener("pointerup", soltar);
    canvas.addEventListener("pointercancel", soltar);

    card.querySelectorAll("[data-pixel-size]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nuevo = Number(btn.dataset.pixelSize);
        if (nuevo === s7.pixelSize) return;
        const tieneDibujo = s7.pixeles.some((col) => col !== "#ffffff");
        if (tieneDibujo && !window.confirm(`Cambiar a ${nuevo}×${nuevo} borrará el dibujo actual. ¿Continuar?`)) {
          return;
        }
        s7.pixelSize = nuevo;
        s7.pixeles = Array(nuevo * nuevo).fill("#ffffff");
        render(ctx);
      });
    });

    card.querySelectorAll("[data-pixel-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s7.colorActual = btn.dataset.pixelColor;
        s7.borrador = false;
        render(ctx);
      });
    });

    document.getElementById("sub7PixelPicker")?.addEventListener("input", (e) => {
      s7.colorActual = e.target.value;
      s7.borrador = false;
      card.querySelectorAll(".sub7-swatch").forEach((b) => b.classList.remove("active"));
      document.getElementById("btnSub7PixelLapiz")?.classList.add("active");
      document.getElementById("btnSub7PixelBorrador")?.classList.remove("active");
    });

    document.getElementById("btnSub7PixelLapiz")?.addEventListener("click", () => {
      s7.borrador = false;
      render(ctx);
    });

    document.getElementById("btnSub7PixelBorrador")?.addEventListener("click", () => {
      s7.borrador = true;
      render(ctx);
    });

    document.getElementById("btnSub7PixelRejilla")?.addEventListener("click", () => {
      s7.verRejilla = !s7.verRejilla;
      document.getElementById("btnSub7PixelRejilla")?.classList.toggle("active", s7.verRejilla);
      dibujarCanvasPixel(canvas);
    });

    document.getElementById("btnSub7PixelLimpiar")?.addEventListener("click", () => {
      s7.pixeles.fill("#ffffff");
      dibujarCanvasPixel(canvas);
    });

    document.getElementById("btnSub7PixelDownload")?.addEventListener("click", () => {
      const exportCanvas = crearCanvasExportPixel();
      descargarCanvasPng(exportCanvas, `pixel-art-${s7.pixelSize}x${s7.pixelSize}.png`);
      ctx.setStatus("¡Dibujo descargado en PNG! 🎨", "ok");
    });

    document.getElementById("btnSub7PixelWhatsApp")?.addEventListener("click", () => {
      const exportCanvas = crearCanvasExportPixel();
      const nombreArchivo = `pixel-art-${s7.pixelSize}x${s7.pixelSize}.png`;

      descargarCanvasPng(exportCanvas, nombreArchivo);

      let copiado = false;
      try {
        if (navigator.clipboard && window.ClipboardItem) {
          const blobPromise = new Promise((resolve) => exportCanvas.toBlob(resolve, "image/png"));
          navigator.clipboard.write([new ClipboardItem({ "image/png": blobPromise })]).catch(() => {});
          copiado = true;
        }
      } catch {}

      const mensaje = encodeURIComponent(`¡Mira el Pixel Art (${s7.pixelSize}×${s7.pixelSize}) que hice! 🎨✨`);
      window.open(`https://wa.me/${NUMERO_WHATSAPP}?text=${mensaje}`, "_blank", "noopener");

      ctx.setStatus(
        copiado
          ? "¡PNG descargado y copiado! En WhatsApp solo pégalo (Ctrl+V) o adjúntalo y envía 📲"
          : "¡PNG descargado! Adjúntalo en el chat de WhatsApp que se abrió 📲",
        "ok"
      );
    });
  }
  // ==========================================
  // 3. RASPA Y GANA (10 imágenes 1x1 secuenciales)
  // ==========================================
  function htmlTabRaspa(esc) {
    const num = s7.raspaIndice + 1;
    const esUltima = num >= TOTAL_RASPA;
    const srcInicial = `${RASPA_CARPETA}raspa${num}${RASPA_EXTENSIONES[0]}`;

    const textoEstado = s7.raspaRevelada
      ? esUltima
        ? `¡Listo! Descubriste las ${TOTAL_RASPA} imágenes 🎉`
        : `¡Imagen ${num} descubierta! Pulsa siguiente ✨`
      : "Pasa el dedo o el mouse para raspar el cuadrado ✨";

    return `
      <div class="sub7-panel">
        <div class="sub7-top-row">
          <span class="sub7-pill gold">Imagen ${num} / ${TOTAL_RASPA}</span>
          <button type="button" class="sub7-mini-btn" id="btnSub7ScratchReset">↻ Reiniciar</button>
        </div>

        <div class="sub7-scratch-stage">
          <div class="sub7-scratch-box" id="sub7ScratchBox">
            <img
              id="sub7ScratchImg"
              class="sub7-scratch-img"
              src="${esc(srcInicial)}"
              alt="Sorpresa ${num}"
              draggable="false" />
            <canvas
              id="sub7ScratchCanvas"
              class="sub7-scratch-canvas${s7.raspaRevelada ? " revelada listo" : ""}"
              width="400"
              height="400"></canvas>
          </div>

          <p class="sub7-scratch-status" id="sub7ScratchStatus">${esc(textoEstado)}</p>

          <button
            type="button"
            class="primary"
            id="btnSub7ScratchNext"
            style="width:100%;"
            ${s7.raspaRevelada ? "" : "disabled"}>
            ${esUltima ? "↻ Volver a la imagen 1" : "Siguiente imagen →"}
          </button>
        </div>
      </div>
    `;
  }

  function inicializarRaspa(ctx) {
    const num = s7.raspaIndice + 1;
    const esUltima = num >= TOTAL_RASPA;
    const img = document.getElementById("sub7ScratchImg");
    const box = document.getElementById("sub7ScratchBox");
    const canvas = document.getElementById("sub7ScratchCanvas");
    const btnNext = document.getElementById("btnSub7ScratchNext");
    const statusEl = document.getElementById("sub7ScratchStatus");

    // Prueba automáticamente .png -> .jpg -> .jpeg -> .webp
    if (img) {
      let extIdx = 0;
      img.addEventListener("error", () => {
        extIdx += 1;
        if (extIdx < RASPA_EXTENSIONES.length) {
          img.src = `${RASPA_CARPETA}raspa${num}${RASPA_EXTENSIONES[extIdx]}`;
        } else {
          img.style.display = "none";
          if (box && !box.querySelector(".sub7-scratch-fallback")) {
            const aviso = document.createElement("div");
            aviso.className = "sub7-scratch-fallback";
            aviso.textContent = `Agrega ${RASPA_CARPETA}raspa${num}.png o .jpg`;
            box.insertBefore(aviso, canvas || null);
          }
        }
      });
    }

    if (canvas && !s7.raspaRevelada) {
      const c = canvas.getContext("2d");
      const grad = c.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#cbd5e1");
      grad.addColorStop(0.45, "#94a3b8");
      grad.addColorStop(0.7, "#e2e8f0");
      grad.addColorStop(1, "#64748b");
      c.fillStyle = grad;
      c.fillRect(0, 0, canvas.width, canvas.height);

      c.fillStyle = "#1e293b";
      c.font = "700 26px Outfit, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("✨ Raspa aquí ✨", canvas.width / 2, canvas.height / 2);
      canvas.classList.add("listo");

      let raspando = false;
      let ultimoPunto = null;
      let trazos = 0;

      const puntoDesdeEvento = (e) => {
        const rect = canvas.getBoundingClientRect();
        return {
          x: (e.clientX - rect.left) * (canvas.width / rect.width),
          y: (e.clientY - rect.top) * (canvas.height / rect.height)
        };
      };

      const rasparLinea = (p1, p2) => {
        c.globalCompositeOperation = "destination-out";
        c.lineCap = "round";
        c.lineJoin = "round";
        c.lineWidth = 58;
        c.beginPath();
        c.moveTo(p1.x, p1.y);
        c.lineTo(p2.x, p2.y);
        c.stroke();
      };

      const revisarPorcentaje = () => {
        if (s7.raspaRevelada) return;
        const imgData = c.getImageData(0, 0, canvas.width, canvas.height).data;
        let borrados = 0;
        const paso = 24;
        const totalMuestras = imgData.length / (4 * paso);
        for (let i = 3; i < imgData.length; i += 4 * paso) {
          if (imgData[i] === 0) borrados++;
        }
        if (borrados / totalMuestras > 0.52) {
          s7.raspaRevelada = true;
          raspando = false;
          canvas.classList.add("revelada");
          if (btnNext) btnNext.disabled = false;
          if (statusEl) {
            statusEl.textContent = esUltima
              ? `¡Listo! Descubriste las ${TOTAL_RASPA} imágenes 🎉`
              : `¡Imagen ${num} descubierta! Pulsa siguiente ✨`;
          }
        }
      };

      canvas.addEventListener("pointerdown", (e) => {
        if (s7.raspaRevelada) return;
        raspando = true;
        canvas.setPointerCapture?.(e.pointerId);
        const p = puntoDesdeEvento(e);
        rasparLinea(p, p);
        ultimoPunto = p;
      });

      canvas.addEventListener("pointermove", (e) => {
        if (!raspando || s7.raspaRevelada) return;
        const p = puntoDesdeEvento(e);
        rasparLinea(ultimoPunto || p, p);
        ultimoPunto = p;
        trazos += 1;
        if (trazos % 12 === 0) revisarPorcentaje();
      });

      const terminar = () => {
        if (!raspando) return;
        raspando = false;
        ultimoPunto = null;
        revisarPorcentaje();
      };

      canvas.addEventListener("pointerup", terminar);
      canvas.addEventListener("pointercancel", terminar);
    }

    btnNext?.addEventListener("click", () => {
      if (esUltima) {
        s7.raspaIndice = 0;
      } else {
        s7.raspaIndice += 1;
      }
      s7.raspaRevelada = false;
      render(ctx);
    });

    document.getElementById("btnSub7ScratchReset")?.addEventListener("click", () => {
      s7.raspaIndice = 0;
      s7.raspaRevelada = false;
      render(ctx);
    });
  }

  // ==========================================
  // 4. PAPEL BURBUJA
  // ==========================================
  function mensajeBurbuja() {
    const n = s7.totalReventadas;
    if (n === 0) return "Toca las burbujas para desestresarte un rato 🫧";
    if (n < 15) return "¡Pop!";
    if (n < 36) return "Ya vas agarrando ritmo :3 ✨";
    if (n === 36) return "🎉 ¡Terminaste una lámina completa! Pide otra abajo.";
    if (n < 72) return "Eres increible princesa 🫧";
    return `👑 Eres sorprendete princesa (${n} reventadas)`;
  }

  function htmlTabBurbujas(esc) {
    const burbujasHtml = s7.burbujas
      .map(
        (popped, idx) => `
          <button
            type="button"
            class="sub7-bubble${popped ? " popped" : ""}"
            data-bubble="${idx}"
            aria-label="Burbuja ${idx + 1}${popped ? " reventada" : ""}"
            ${popped ? "disabled" : ""}></button>
        `
      )
      .join("");

    return `
      <div class="sub7-panel">
        <div class="sub7-top-row">
          <span class="sub7-pill" id="sub7BubbleCount">Reventadas: ${s7.totalReventadas}</span>
          <button type="button" class="sub7-mini-btn" id="btnSub7BubbleSound">
            ${s7.sonidoActivo ? "🔊 Sonido: Sí" : "🔇 Sonido: No"}
          </button>
        </div>

        <div class="sub7-bubble-msg" id="sub7BubbleMsg">${esc(mensajeBurbuja())}</div>
        <div class="sub7-bubble-grid">${burbujasHtml}</div>

        <button type="button" class="primary" id="btnSub7BubbleNew" style="width:100%;">
          🫧 Nueva lámina de burbujas
        </button>
      </div>
    `;
  }

  // ==========================================
  // RENDER PRINCIPAL Y EVENTOS
  // ==========================================
  function render(ctx) {
    ctxActual = ctx;
    const { esc, botonVolverHomeHtml, vincularBotonVolverHome, navegarA, t } = ctx;
    const card = document.getElementById("mainCard");
    if (!card) return;

    if (!tecladoVinculado) {
      tecladoVinculado = true;
      window.addEventListener("keydown", (e) => {
        if (!document.getElementById("sub7AhorcadoWrap")) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key && e.key.length === 1) {
          intentarLetra(e.key);
        }
      });
    }

    let cuerpo = "";
    if (s7.tab === "ahorcado") cuerpo = htmlTabAhorcado(esc);
    else if (s7.tab === "pixel") cuerpo = htmlTabPixel(esc);
    else if (s7.tab === "raspa") cuerpo = htmlTabRaspa(esc);
    else cuerpo = htmlTabBurbujas(esc);

    card.innerHTML = `
      <div class="card-progress-track">
        <div class="card-progress-fill" style="width:100%"></div>
      </div>
      <div class="card-anim">
        ${botonVolverHomeHtml()}
        <span class="card-badge">Arcade • 4 minijuegos</span>
        <h2 class="card-title">Sala de Juegos 🕹️</h2>
        <p class="card-parrafo">Un rincón para pasar el rato, dibujar o recordar viejos tiempos jugando ahorcado, princesa :3</p>

        <div class="sub7-tabs">
          <button type="button" class="sub7-tab-btn${s7.tab === "ahorcado" ? " active" : ""}" data-sub7-tab="ahorcado">🪢 Ahorcado</button>
          <button type="button" class="sub7-tab-btn${s7.tab === "pixel" ? " active" : ""}" data-sub7-tab="pixel">🎨 Pixel Art</button>
          <button type="button" class="sub7-tab-btn${s7.tab === "raspa" ? " active" : ""}" data-sub7-tab="raspa">✨ Raspa</button>
          <button type="button" class="sub7-tab-btn${s7.tab === "burbujas" ? " active" : ""}" data-sub7-tab="burbujas">🫧 Burbujas</button>
        </div>

        ${cuerpo}

        <button type="button" id="btnSub7HomeBottom" class="secondary" style="width:100%;">
          ${esc(t("hub.volver"))}
        </button>
      </div>
    `;

    vincularBotonVolverHome();
    document.getElementById("btnSub7HomeBottom")?.addEventListener("click", () => navegarA("#home"));

    card.querySelectorAll("[data-sub7-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s7.tab = btn.dataset.sub7Tab;
        ctx.setStatus("");
        render(ctx);
      });
    });

    if (s7.tab === "ahorcado") {
      card.querySelectorAll("[data-letra]").forEach((btn) => {
        btn.addEventListener("click", () => intentarLetra(btn.dataset.letra));
      });
      document.getElementById("btnSub7AhorcadoReset")?.addEventListener("click", () => {
        reiniciarJuegoAhorcado();
        render(ctx);
      });
      document.getElementById("btnSub7AhorcadoNext")?.addEventListener("click", () => {
        avanzarPalabraAhorcado();
        render(ctx);
      });
    } else if (s7.tab === "pixel") {
      vincularPixelArt(card, ctx);
    } else if (s7.tab === "raspa") {
      inicializarRaspa(ctx);
    } else if (s7.tab === "burbujas") {
      card.querySelectorAll("[data-bubble]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.bubble);
          if (s7.burbujas[idx]) return;
          s7.burbujas[idx] = true;
          s7.totalReventadas += 1;
          btn.classList.add("popped");
          btn.disabled = true;
          sonarPop();

          const countEl = document.getElementById("sub7BubbleCount");
          if (countEl) countEl.textContent = `Reventadas: ${s7.totalReventadas}`;
          const msgEl = document.getElementById("sub7BubbleMsg");
          if (msgEl) msgEl.textContent = mensajeBurbuja();
        });
      });

      document.getElementById("btnSub7BubbleSound")?.addEventListener("click", () => {
        s7.sonidoActivo = !s7.sonidoActivo;
        render(ctx);
      });

      document.getElementById("btnSub7BubbleNew")?.addEventListener("click", () => {
        s7.burbujas = Array(TOTAL_BURBUJAS).fill(false);
        render(ctx);
      });
    }
  }

  window.Sub7 = { render };
})();