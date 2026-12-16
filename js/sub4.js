// ==========================================
// MÓDULO SUB 4: CUPONERA DE CUMPLEAÑOS
// ==========================================
(function () {
  const TABLA = "cupones_cumple";
  const PIN_FABIAN = "2701"; // Mismo PIN que Sub 1
  const WHATSAPP_FABIAN = "573163192419"; // Pon tu número con código de país (sin + ni espacios)

  const s4 = {
    cupones: [],
    cargado: false,
    cargando: false,
    error: "",
    filtro: "todos", // "todos" | "disponibles" | "canjeados"
    confirmandoId: null,
    detalleCanje: "",
    // Panel discreto de Fabián
    mostrarPin: false,
    esFabian: false,
    confirmarReset: false
  };

  let ctxActual = null;

  function normalizarHistorial(raw) {
    if (Array.isArray(raw)) return raw;
    if (typeof raw === "string") {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      } catch {}
    }
    return [];
  }

  function formatearFecha(iso) {
    if (!iso) return "";
    try {
      const d = new Date(iso);
      return d.toLocaleString("es-CO", {
        day: "numeric",
        month: "short",
        hour: "numeric",
        minute: "2-digit"
      });
    } catch {
      return String(iso);
    }
  }

  function crearUrlWhatsapp(cupon, detalle = "", fechaIso = "") {
    const num = String(WHATSAPP_FABIAN || "").replace(/\D/g, "");
    const lineas = [
      `*¡Hola! Acabo de canjear un vale de mi cuponera de cumpleaños:*`,
      `- *Vale:* ${cupon.titulo}`
    ];
    if (detalle && detalle.trim()) {
      lineas.push(`- *Nota:* ${detalle.trim()}`);
    }
    if (fechaIso) {
      lineas.push(`- *Fecha:* ${formatearFecha(fechaIso)}`);
    }
    lineas.push(`¡Te toca cumplir, Mi amor! :3`);

    const texto = encodeURIComponent(lineas.join("\n"));
    return num
      ? `https://api.whatsapp.com/send?phone=${num}&text=${texto}`
      : `https://api.whatsapp.com/send?text=${texto}`;
  }

  async function sbRequest(query = "", opciones = {}) {
    const cfg = ctxActual.config;
    const base = cfg.supabaseUrl.replace(/\/+$/, "").replace(/\/rest\/v1$/i, "");
    const url = `${base}/rest/v1/${encodeURIComponent(TABLA)}${query ? `?${query}` : ""}`;
    const headers = {
      apikey: cfg.supabaseKey,
      "Content-Type": "application/json",
      ...(opciones.headers || {})
    };
    if (!cfg.supabaseKey.startsWith("sb_publishable_")) {
      headers.Authorization = `Bearer ${cfg.supabaseKey}`;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);
    try {
      return await fetch(url, { ...opciones, headers, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  async function leerError(resp) {
    try {
      const txt = await resp.text();
      const json = JSON.parse(txt);
      return json.message || json.hint || txt;
    } catch {
      return `HTTP ${resp.status}`;
    }
  }

  async function cargarDatos(ctx, silencioso = false) {
    if (ctx) ctxActual = ctx;
    if (!ctxActual) return false;
    s4.cargando = true;
    s4.error = "";
    if (!silencioso) ctxActual.setStatus("Cargando cuponera...");

    try {
      const resp = await sbRequest("select=*&order=orden.asc,id.asc");
      if (!resp.ok) throw new Error(await leerError(resp));
      const data = await resp.json();
      s4.cupones = (Array.isArray(data) ? data : []).map((row) => ({
        ...row,
        usos_totales: Number(row.usos_totales) || 1,
        usos_usados: Number(row.usos_usados) || 0,
        historial: normalizarHistorial(row.historial)
      }));
      s4.cargado = true;
      if (!silencioso) ctxActual.setStatus("");
      return true;
    } catch (err) {
      console.error(err);
      s4.error = err.message || "Error al conectar con Supabase.";
      if (!silencioso) ctxActual.setStatus(s4.error, "error");
      return false;
    } finally {
      s4.cargando = false;
    }
  }

  async function actualizarCupon(id, cambios) {
    const resp = await sbRequest(`id=eq.${encodeURIComponent(id)}`, {
      method: "PATCH",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify({
        ...cambios,
        actualizado_en: new Date().toISOString()
      })
    });
    if (!resp.ok) throw new Error(await leerError(resp));
    return await resp.json();
  }

  async function reiniciarTodosCupones() {
    const resp = await sbRequest("id=gt.0", {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        usos_usados: 0,
        historial: [],
        actualizado_en: new Date().toISOString()
      })
    });
    if (!resp.ok) throw new Error(await leerError(resp));
  }

  function calcularTotales() {
    let totales = 0;
    let usados = 0;
    for (const c of s4.cupones) {
      totales += c.usos_totales;
      usados += Math.min(c.usos_usados, c.usos_totales);
    }
    return { totales, usados, disponibles: Math.max(0, totales - usados) };
  }

  function htmlTicket(c, esc, parrafoHtml) {
    const restantes = Math.max(0, c.usos_totales - c.usos_usados);
    const agotado = restantes === 0;
    const confirmando = String(s4.confirmandoId) === String(c.id);

    const badgeTexto = agotado
      ? "✓ Agotado"
      : c.usos_totales === 1
        ? "1 disponible"
        : `${restantes} de ${c.usos_totales} disp.`;

    const historialHtml = c.historial.length
      ? `
        <div class="sub4-history">
          ${c.historial
            .map((h, idx) => {
              const waUrl = crearUrlWhatsapp(c, h.detalle || "", h.fecha || "");
              return `
                <div class="sub4-history-item">
                  <span>
                    <strong>Canje #${idx + 1}:</strong> ${esc(formatearFecha(h.fecha))}
                    ${h.detalle ? ` — “${esc(h.detalle)}”` : ""}
                  </span>
                  <a href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer" class="sub4-wa-btn">
                    💬 WhatsApp
                  </a>
                </div>
              `;
            })
            .join("")}
        </div>
      `
      : "";

    let accionHtml = "";
    if (agotado) {
      accionHtml = `<button type="button" class="sub4-redeem-btn" disabled>✓ Vale ya canjeado</button>`;
    } else if (confirmando) {
      accionHtml = `
        <div class="sub4-confirm-redeem">
          <p>¿Segura que quieres canjear 1 uso de este vale?</p>
          <input
            type="text"
            id="sub4DetalleInput"
            class="sub4-input"
            maxlength="180"
            placeholder="Nota opcional (ej: cuándo lo quieres o qué tarea)..."
            value="${esc(s4.detalleCanje)}" />
          <div class="sub4-confirm-row">
            <button type="button" class="secondary" id="btnSub4CancelarCanje">Cancelar</button>
            <button type="button" class="primary" id="btnSub4ConfirmarCanje" data-cupon-id="${esc(c.id)}">Sí, canjear 🎟️</button>
          </div>
        </div>
      `;
    } else {
      accionHtml = `
        <button type="button" class="sub4-redeem-btn" data-pedir-canje="${esc(c.id)}">
          Canjear vale 🎟️
        </button>
      `;
    }

    return `
      <article class="sub4-ticket${agotado ? " agotado" : ""}">
        <div class="sub4-ticket-head">
          <div class="sub4-ticket-title-wrap">
            <span class="sub4-icon" aria-hidden="true">${esc(c.icono || "🎟️")}</span>
            <h3 class="sub4-title">${esc(c.titulo)}</h3>
          </div>
          <span class="sub4-qty-pill${agotado ? " done" : ""}">${esc(badgeTexto)}</span>
        </div>

        <p class="sub4-desc">${parrafoHtml(c.descripcion)}</p>
        ${c.nota ? `<p class="sub4-nota">${esc(c.nota)}</p>` : ""}

        <div class="sub4-divider"></div>
        ${accionHtml}
        ${historialHtml}
      </article>
    `;
  }

  function htmlPanelFabian(esc) {
    if (!s4.esFabian) {
      return `
        <div class="sub4-admin-wrap">
          <button type="button" class="sub4-admin-toggle" id="btnSub4TogglePin">🔒 Panel de Fabián</button>
          ${
            s4.mostrarPin
              ? `
                <div class="sub4-admin-box">
                  <div class="sub4-pin-row">
                    <input type="password" id="sub4PinInput" class="sub4-input" placeholder="PIN..." />
                    <button type="button" class="primary" id="btnSub4EntrarPin">Entrar</button>
                  </div>
                </div>
              `
              : ""
          }
        </div>
      `;
    }

    const usadosLista = s4.cupones.filter((c) => c.usos_usados > 0);
    const listaUndoHtml = usadosLista.length
      ? usadosLista
          .map(
            (c) => `
              <div class="sub4-admin-row">
                <span>${esc(c.icono)} ${esc(c.titulo)} (${c.usos_usados}/${c.usos_totales} usados)</span>
                <button type="button" class="sub4-undo-btn" data-undo-id="${esc(c.id)}">Devolver 1 uso</button>
              </div>
            `
          )
          .join("")
      : `<div class="sub4-empty" style="margin-bottom:0;">Todavía no hay vales canjeados.</div>`;

    return `
      <div class="sub4-admin-wrap">
        <div class="sub4-admin-box">
          <div class="sub4-toolbar" style="margin-bottom:10px;">
            <strong style="color:#6ee7b7;font-size:0.86rem;">🔓 Panel de Fabián</strong>
            <button type="button" class="sub4-admin-toggle" id="btnSub4SalirFabian">Cerrar panel</button>
          </div>

          ${listaUndoHtml}

          <div class="sub4-danger-zone">
            ${
              s4.confirmarReset
                ? `
                  <p style="margin:0 0 8px;font-size:0.82rem;color:#fecdd3;">¿Reiniciar todos los vales a 0 canjeados y borrar el historial?</p>
                  <div class="sub4-confirm-row">
                    <button type="button" class="secondary" id="btnSub4CancelarReset">Cancelar</button>
                    <button type="button" class="sub4-danger-btn solid" id="btnSub4ConfirmarReset">Sí, reiniciar</button>
                  </div>
                `
                : `<button type="button" class="sub4-danger-btn" id="btnSub4PedirReset">🗑️ Reiniciar toda la cuponera</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  async function render(ctx) {
    ctxActual = ctx;
    const { esc, parrafoHtml, botonVolverHomeHtml, vincularBotonVolverHome, setStatus, navegarA, t } = ctx;
    const card = document.getElementById("mainCard");
    if (!card) return;

    if (!s4.cargado && !s4.cargando) {
      card.innerHTML = `
        <div class="card-progress-track"><div class="card-progress-fill" style="width:100%"></div></div>
        <div class="card-anim">
          ${botonVolverHomeHtml()}
          <span class="card-badge">Cuponera • 14 vales</span>
          <h2 class="card-title">Cuponera de Cumpleaños 🎟️</h2>
          <p class="card-parrafo">Cargando tus vales desde Supabase...</p>
        </div>
      `;
      vincularBotonVolverHome();
      await cargarDatos(ctx);
    }

    const { totales, usados, disponibles } = calcularTotales();
    const porcentaje = totales ? Math.round((usados / totales) * 100) : 0;

    const filtrados = s4.cupones.filter((c) => {
      if (s4.filtro === "disponibles") return c.usos_usados < c.usos_totales;
      if (s4.filtro === "canjeados") return c.usos_usados > 0;
      return true;
    });

    const listaHtml = !s4.cupones.length
      ? `<div class="sub4-empty">Aún no hay vales cargados. Ejecuta el SQL de <strong>cupones_cumple</strong> en Supabase.</div>`
      : filtrados.length
        ? `<div class="sub4-list">${filtrados.map((c) => htmlTicket(c, esc, parrafoHtml)).join("")}</div>`
        : `<div class="sub4-empty">No hay vales en esta categoría todavía.</div>`;

    card.innerHTML = `
      <div class="card-progress-track">
        <div class="card-progress-fill" style="width:${Math.max(10, porcentaje)}%"></div>
      </div>
      <div class="card-anim">
        ${botonVolverHomeHtml()}
        <span class="card-badge">Cuponera • Para ti :3</span>
        <h2 class="card-title">Cuponera de Cumpleaños 🎟️</h2>
        <p class="card-parrafo">Cada vez que canjees un vale queda registrado automáticamente y te abre WhatsApp para avisarme, princesa.</p>

        <div class="sub4-summary">
          <div class="sub4-stat">
            <div class="sub4-stat-num green">${disponibles}</div>
            <div class="sub4-stat-label">Disponibles</div>
          </div>
          <div class="sub4-stat">
            <div class="sub4-stat-num gold">${usados}</div>
            <div class="sub4-stat-label">Canjeados</div>
          </div>
          <div class="sub4-stat">
            <div class="sub4-stat-num">${totales}</div>
            <div class="sub4-stat-label">Totales</div>
          </div>
        </div>

        <div class="sub4-toolbar">
          <div class="sub4-filters">
            <button type="button" class="sub4-filter-btn${s4.filtro === "todos" ? " active" : ""}" data-sub4-filtro="todos">Todos</button>
            <button type="button" class="sub4-filter-btn${s4.filtro === "disponibles" ? " active" : ""}" data-sub4-filtro="disponibles">Disponibles</button>
            <button type="button" class="sub4-filter-btn${s4.filtro === "canjeados" ? " active" : ""}" data-sub4-filtro="canjeados">Canjeados</button>
          </div>
          <button type="button" class="sub4-refresh-btn" id="btnSub4Refresh">↻ Actualizar</button>
        </div>

        ${listaHtml}
        ${htmlPanelFabian(esc)}

        <button type="button" id="btnSub4HomeBottom" class="secondary" style="width:100%;margin-top:12px;">
          ${esc(t("hub.volver"))}
        </button>
      </div>
    `;

    vincularBotonVolverHome();
    document.getElementById("btnSub4HomeBottom")?.addEventListener("click", () => navegarA("#home"));

    // Filtros
    card.querySelectorAll("[data-sub4-filtro]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s4.filtro = btn.dataset.sub4Filtro;
        s4.confirmandoId = null;
        render(ctx);
      });
    });

    // Actualizar desde Supabase
    document.getElementById("btnSub4Refresh")?.addEventListener("click", async () => {
      await cargarDatos(ctx);
      render(ctx);
    });

    // Abrir confirmación de canje
    card.querySelectorAll("[data-pedir-canje]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s4.confirmandoId = btn.dataset.pedirCanje;
        s4.detalleCanje = "";
        render(ctx);
      });
    });

    document.getElementById("sub4DetalleInput")?.addEventListener("input", (e) => {
      s4.detalleCanje = e.target.value;
    });

    document.getElementById("btnSub4CancelarCanje")?.addEventListener("click", () => {
      s4.confirmandoId = null;
      s4.detalleCanje = "";
      render(ctx);
    });

    document.getElementById("btnSub4ConfirmarCanje")?.addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      const cid = btn.dataset.cuponId;
      const cupon = s4.cupones.find((c) => String(c.id) === String(cid));
      if (!cupon || cupon.usos_usados >= cupon.usos_totales) return;

      btn.disabled = true;
      setStatus("Canjeando vale...");
      const detalleLimpio = s4.detalleCanje.trim();
      const fechaAhora = new Date().toISOString();
      const waUrl = crearUrlWhatsapp(cupon, detalleLimpio, fechaAhora);

      try {
        const nuevoHist = [
          ...cupon.historial,
          {
            fecha: fechaAhora,
            detalle: detalleLimpio
          }
        ];
        await actualizarCupon(cupon.id, {
          usos_usados: cupon.usos_usados + 1,
          historial: nuevoHist
        });
        s4.confirmandoId = null;
        s4.detalleCanje = "";
        await cargarDatos(ctx, true);
        setStatus(`¡Vale "${cupon.titulo}" canjeado! Abriendo WhatsApp... 🎟️`, "ok");
        render(ctx);

        // Abre WhatsApp con el mensaje listo para enviar
        window.open(waUrl, "_blank", "noopener,noreferrer");
      } catch (err) {
        setStatus(`Error al canjear: ${err.message}`, "error");
        btn.disabled = false;
      }
    });

    // Panel de Fabián
    document.getElementById("btnSub4TogglePin")?.addEventListener("click", () => {
      s4.mostrarPin = !s4.mostrarPin;
      render(ctx);
    });

    const validarPin = () => {
      const val = document.getElementById("sub4PinInput")?.value.trim() || "";
      if (val === PIN_FABIAN) {
        s4.esFabian = true;
        s4.mostrarPin = false;
        setStatus("");
        render(ctx);
      } else {
        setStatus("PIN incorrecto.", "error");
      }
    };

    document.getElementById("btnSub4EntrarPin")?.addEventListener("click", validarPin);
    document.getElementById("sub4PinInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") validarPin();
    });

    document.getElementById("btnSub4SalirFabian")?.addEventListener("click", () => {
      s4.esFabian = false;
      s4.confirmarReset = false;
      render(ctx);
    });

    // Devolver 1 uso en un vale específico
    card.querySelectorAll("[data-undo-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const cupon = s4.cupones.find((c) => String(c.id) === String(btn.dataset.undoId));
        if (!cupon || cupon.usos_usados <= 0) return;

        btn.disabled = true;
        setStatus("Devolviendo 1 uso...");
        try {
          const nuevoHist = cupon.historial.slice(0, -1);
          await actualizarCupon(cupon.id, {
            usos_usados: Math.max(0, cupon.usos_usados - 1),
            historial: nuevoHist
          });
          await cargarDatos(ctx, true);
          setStatus("Se devolvió 1 uso al vale ✓", "ok");
          render(ctx);
        } catch (err) {
          setStatus(`Error: ${err.message}`, "error");
          btn.disabled = false;
        }
      });
    });

    // Reinicio total de la cuponera
    document.getElementById("btnSub4PedirReset")?.addEventListener("click", () => {
      s4.confirmarReset = true;
      render(ctx);
    });

    document.getElementById("btnSub4CancelarReset")?.addEventListener("click", () => {
      s4.confirmarReset = false;
      render(ctx);
    });

    document.getElementById("btnSub4ConfirmarReset")?.addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      setStatus("Reiniciando toda la cuponera...");
      try {
        await reiniciarTodosCupones();
        s4.confirmarReset = false;
        s4.confirmandoId = null;
        await cargarDatos(ctx, true);
        setStatus("Cuponera reiniciada desde cero ✓", "ok");
        render(ctx);
      } catch (err) {
        setStatus(`Error al reiniciar: ${err.message}`, "error");
        btn.disabled = false;
      }
    });
  }

  function obtenerBadgeHub() {
    if (!s4.cargado) return "14 vales";
    const { disponibles, totales } = calcularTotales();
    return `${disponibles}/${totales} disp.`;
  }

  window.Sub4 = {
    cargarDatos,
    render,
    obtenerBadgeHub
  };
})();