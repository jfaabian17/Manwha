// ==========================================
// MÓDULO SUB 5: PASTEL INTERACTIVO + CONFETI
// ==========================================
(function () {
  const TOTAL_VELAS = 5;

  // EDITAR AQUÍ LOS TEXTOS DE LA SORPRESA FINAL
  const TEXTOS_SUB5 = {
    badge: "Cumpleaños • 27/01",
    titulo: "Pide un deseo, princesa 🎂",
    intro: "Cierra los ojos un segundo, pide tu deseo de cumpleaños y toca cada velita para soplarla.",
    pistaBloqueada: "✨ Apaga todas las velitas del pastel para desbloquear tu mensaje sorpresa de cumpleaños...",
    sorpresaBadge: "🎉 ¡Feliz cumpleaños, mi princesa!",
    sorpresaTitulo: "¡Que se cumpla todo lo que pediste!",
    sorpresaMensaje: "Hoy celebramos otro año de tenerte en este mundo, mi amor. Quise dejarte este último rincón solo para desearte un cumpleaños tan bonito, loco y especial como tú.\n\nEspero que este nuevo año te traiga muchísima paz, risas hasta que duela la panza, metas cumplidas y días en los que nunca te falte un motivo para sonreír. Gracias por dejarme ser parte de tu vida y de tus locuras.",
    sorpresaPd: "P.D.: Con mucho amor jeje :3",
    botonRepetir: "🕯️ Encender velitas otra vez"
  };

  const s5 = {
    velas: Array(TOTAL_VELAS).fill(true), // true = encendida, false = apagada
    desbloqueado: false,
    ordenApagado: []
  };

  let confettiAnimId = null;
  let confettiCanvas = null;

  function detenerConfeti() {
    if (confettiAnimId) {
      cancelAnimationFrame(confettiAnimId);
      confettiAnimId = null;
    }
    if (confettiCanvas) {
      confettiCanvas.remove();
      confettiCanvas = null;
    }
  }

  function lanzarConfeti() {
    detenerConfeti();

    const canvas = document.createElement("canvas");
    canvas.className = "sub5-confetti-canvas";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    confettiCanvas = canvas;

    const ctx = canvas.getContext("2d");
    const colores = ["#34d399", "#38bdf8", "#fcd34d", "#f472b6", "#c084fc", "#ffffff"];
    const particulas = [];

    for (let i = 0; i < 130; i++) {
      const angulo = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
      const velocidad = 6 + Math.random() * 11;
      particulas.push({
        x: canvas.width * (0.2 + Math.random() * 0.6),
        y: canvas.height * 0.45 + (Math.random() - 0.5) * 80,
        vx: Math.cos(angulo) * velocidad + (Math.random() - 0.5) * 4,
        vy: Math.sin(angulo) * velocidad - Math.random() * 4,
        w: 6 + Math.random() * 6,
        h: 4 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: colores[i % colores.length],
        alpha: 1
      });
    }

    const animar = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let vivas = 0;

      for (const p of particulas) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.24; // gravedad
        p.vx *= 0.99;
        p.rot += p.vRot;
        if (p.y > canvas.height * 0.78) {
          p.alpha -= 0.02;
        }

        if (p.alpha > 0 && p.y < canvas.height + 30) {
          vivas++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }

      if (vivas > 0) {
        confettiAnimId = requestAnimationFrame(animar);
      } else {
        detenerConfeti();
      }
    };

    confettiAnimId = requestAnimationFrame(animar);
  }

  function velasRestantes() {
    return s5.velas.filter(Boolean).length;
  }

  function textoContador() {
    const rest = velasRestantes();
    if (rest === 0) return "🎉 ¡Deseo pedido! Feliz cumpleaños, princesa";
    if (rest === 1) return "🕯️ ¡Solo falta 1 velita por apagar!";
    return `🕯️ Toca las velitas — Faltan ${rest} de ${TOTAL_VELAS}`;
  }

  function tarjetaSorpresaHtml(esc, parrafoHtml) {
    if (!s5.desbloqueado) {
      return `<div class="sub5-locked-hint">${esc(TEXTOS_SUB5.pistaBloqueada)}</div>`;
    }

    return `
      <div class="sub5-surprise-card">
        <span class="sub5-surprise-badge">${esc(TEXTOS_SUB5.sorpresaBadge)}</span>
        <h3 class="sub5-surprise-title">${esc(TEXTOS_SUB5.sorpresaTitulo)}</h3>
        <p class="sub5-surprise-text">${parrafoHtml(TEXTOS_SUB5.sorpresaMensaje)}</p>
        <p class="sub5-surprise-pd">${esc(TEXTOS_SUB5.sorpresaPd)}</p>
      </div>
    `;
  }

  function render(ctx) {
    const { esc, parrafoHtml, botonVolverHomeHtml, vincularBotonVolverHome, navegarA, t } = ctx;
    const card = document.getElementById("mainCard");
    if (!card) return;

    const rest = velasRestantes();
    const porcentaje = Math.round(((TOTAL_VELAS - rest) / TOTAL_VELAS) * 100);

    const velasHtml = s5.velas
      .map(
        (encendida, i) => `
          <button
            type="button"
            class="sub5-candle${encendida ? "" : " apagada"}"
            data-vela="${i}"
            aria-label="Velita ${i + 1}${encendida ? ", encendida. Toca para apagar" : ", apagada"}">
            <span class="sub5-flame" aria-hidden="true"></span>
            <span class="sub5-smoke" aria-hidden="true"></span>
            <span class="sub5-wick" aria-hidden="true"></span>
            <span class="sub5-candle-body" aria-hidden="true"></span>
          </button>
        `
      )
      .join("");

    card.innerHTML = `
      <div class="card-progress-track">
        <div class="card-progress-fill" id="sub5ProgressFill" style="width:${Math.max(12, porcentaje)}%"></div>
      </div>
      <div class="card-anim">
        ${botonVolverHomeHtml()}
        <span class="card-badge">${esc(TEXTOS_SUB5.badge)}</span>
        <h2 class="card-title">${esc(TEXTOS_SUB5.titulo)}</h2>
        <p class="card-parrafo">${parrafoHtml(TEXTOS_SUB5.intro)}</p>

        <div class="sub5-stage${s5.desbloqueado ? " celebrando" : ""}" id="sub5Stage">
          <div class="sub5-counter-pill" id="sub5CounterPill">${esc(textoContador())}</div>

          <div class="sub5-cake-wrap">
            <div class="sub5-candles">${velasHtml}</div>

            <div class="sub5-tier-top">
              <div class="sub5-frosting">
                <span class="sub5-drip"></span>
                <span class="sub5-drip"></span>
                <span class="sub5-drip"></span>
                <span class="sub5-drip"></span>
                <span class="sub5-drip"></span>
              </div>
              <div class="sub5-sprinkles">
                <span style="top:6px;left:22px;background:#34d399;transform:rotate(20deg)"></span>
                <span style="top:8px;left:58px;background:#f472b6;transform:rotate(-25deg)"></span>
                <span style="top:5px;left:96px;background:#38bdf8;transform:rotate(15deg)"></span>
                <span style="top:9px;left:128px;background:#a78bfa;transform:rotate(-18deg)"></span>
              </div>
            </div>

            <div class="sub5-tier-bottom">
              <div class="sub5-frosting">
                <span class="sub5-drip"></span>
                <span class="sub5-drip"></span>
                <span class="sub5-drip"></span>
                <span class="sub5-drip"></span>
                <span class="sub5-drip"></span>
                <span class="sub5-drip"></span>
                <span class="sub5-drip"></span>
              </div>
              <div class="sub5-sprinkles">
                <span style="top:6px;left:26px;background:#fbbf24;transform:rotate(-15deg)"></span>
                <span style="top:8px;left:70px;background:#38bdf8;transform:rotate(25deg)"></span>
                <span style="top:5px;left:112px;background:#f472b6;transform:rotate(-20deg)"></span>
                <span style="top:9px;left:156px;background:#a78bfa;transform:rotate(18deg)"></span>
                <span style="top:6px;left:194px;background:#fbbf24;transform:rotate(-12deg)"></span>
              </div>
            </div>

            <div class="sub5-plate"></div>
          </div>
        </div>

        <div id="sub5SurpriseSlot">
          ${tarjetaSorpresaHtml(esc, parrafoHtml)}
        </div>

        <div class="sub5-actions">
          ${
            s5.desbloqueado
              ? `<button type="button" class="sub5-replay-btn" id="btnSub5Replay">${esc(TEXTOS_SUB5.botonRepetir)}</button>`
              : ""
          }
          <button type="button" class="secondary" id="btnSub5HomeBottom" style="width:100%;">
            ${esc(t("hub.volver"))}
          </button>
        </div>
      </div>
    `;

    vincularBotonVolverHome();
    document.getElementById("btnSub5HomeBottom")?.addEventListener("click", () => {
      detenerConfeti();
      navegarA("#home");
    });

    const vincularReplay = () => {
      document.getElementById("btnSub5Replay")?.addEventListener("click", () => {
        s5.velas = Array(TOTAL_VELAS).fill(true);
        s5.desbloqueado = false;
        s5.ordenApagado = [];
        detenerConfeti();
        render(ctx);
      });
    };
    vincularReplay();

    // Tocar cada vela para apagarla sin perder la animación de humo
    card.querySelectorAll("[data-vela]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.vela);
        if (!s5.velas[idx]) return;

        s5.velas[idx] = false;
        s5.ordenApagado.push(idx);
        btn.classList.add("apagada");
        btn.setAttribute("aria-label", `Velita ${idx + 1}, apagada`);

        const faltan = velasRestantes();
        const pill = document.getElementById("sub5CounterPill");
        if (pill) pill.textContent = textoContador();

        const barra = document.getElementById("sub5ProgressFill");
        if (barra) {
          const pct = Math.round(((TOTAL_VELAS - faltan) / TOTAL_VELAS) * 100);
          barra.style.width = `${Math.max(12, pct)}%`;
        }

        if (faltan === 0 && !s5.desbloqueado) {
          window.Secretos?.revisarVelas(s5.ordenApagado);
          s5.desbloqueado = true;
          document.getElementById("sub5Stage")?.classList.add("celebrando");
          const slot = document.getElementById("sub5SurpriseSlot");
          if (slot) slot.innerHTML = tarjetaSorpresaHtml(esc, parrafoHtml);

          const actions = card.querySelector(".sub5-actions");
          if (actions && !document.getElementById("btnSub5Replay")) {
            actions.insertAdjacentHTML(
              "afterbegin",
              `<button type="button" class="sub5-replay-btn" id="btnSub5Replay">${esc(TEXTOS_SUB5.botonRepetir)}</button>`
            );
            vincularReplay();
          }

          lanzarConfeti();
        }
      });
    });
  }

  window.Sub5 = {
    render,
    detenerConfeti
  };
})();