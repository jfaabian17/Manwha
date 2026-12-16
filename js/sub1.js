// ==========================================
// MÓDULO SUB 1: RETO DE PREGUNTAS 5 vs 5
// ==========================================
(function () {
  const TABLA = "reto_preguntas";
  const MAX_PREGUNTAS_ELLA = 5;
  const MAX_OPCIONES = 10;
  const PIN_FABIAN = "2701"; // Cámbialo si quieres otro PIN para tu panel

  const s1 = {
    preguntas: [],
    cargado: false,
    cargando: false,
    error: "",
    tab: "responder", // "responder" | "crear" | "calificar" | "resultados"
    // Formulario para crear pregunta de Princesa
    formPregunta: "",
    formTipo: "abierta",
    formOpciones: ["", ""],
    // Panel discreto de Fabián
    mostrarPin: false,
    esFabian: false,
    confirmarReset: false
  };

  let ctxActual = null;

  function normalizarOpciones(raw) {
    if (Array.isArray(raw)) return raw.map((x) => String(x));
    if (typeof raw === "string") {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.map((x) => String(x));
      } catch {}
    }
    return [];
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
    s1.cargando = true;
    s1.error = "";
    if (!silencioso) ctxActual.setStatus("Cargando preguntas...");

    try {
      const resp = await sbRequest("select=*&order=orden.asc,id.asc");
      if (!resp.ok) {
        throw new Error(await leerError(resp));
      }
      const data = await resp.json();
      s1.preguntas = (Array.isArray(data) ? data : []).map((row) => ({
        ...row,
        opciones: normalizarOpciones(row.opciones)
      }));
      s1.cargado = true;
      if (!silencioso) ctxActual.setStatus("");
      return true;
    } catch (err) {
      console.error(err);
      s1.error = err.message || "Error al conectar con Supabase.";
      if (!silencioso) ctxActual.setStatus(s1.error, "error");
      return false;
    } finally {
      s1.cargando = false;
    }
  }

  async function actualizarFila(id, cambios) {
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

  async function crearPreguntaFila(datos) {
    const resp = await sbRequest("", {
      method: "POST",
      headers: { Prefer: "return=representation" },
      body: JSON.stringify(datos)
    });
    if (!resp.ok) throw new Error(await leerError(resp));
    return await resp.json();
  }

  async function borrarPreguntaFila(id) {
    const resp = await sbRequest(`id=eq.${encodeURIComponent(id)}`, {
      method: "DELETE"
    });
    if (!resp.ok) throw new Error(await leerError(resp));
  }

  async function reiniciarTodoFila() {
    const respPatch = await sbRequest("creador=eq.fabian", {
      method: "PATCH",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        respuesta: null,
        es_correcta: null,
        comentario: null,
        actualizado_en: new Date().toISOString()
      })
    });
    if (!respPatch.ok) throw new Error(await leerError(respPatch));

    const respDel = await sbRequest("creador=eq.princesa", {
      method: "DELETE"
    });
    if (!respDel.ok) throw new Error(await leerError(respDel));
  }

  function deFabian() {
    return s1.preguntas.filter((q) => q.creador === "fabian");
  }

  function dePrincesa() {
    return s1.preguntas.filter((q) => q.creador === "princesa");
  }

  function pillEstadoHtml(q) {
    if (q.es_correcta === true) return `<span class="sub1-pill ok">✓ Correcta</span>`;
    if (q.es_correcta === false) return `<span class="sub1-pill bad">✗ Incorrecta</span>`;
    if (q.respuesta && String(q.respuesta).trim()) {
      return `<span class="sub1-pill wait">⏳ Por calificar</span>`;
    }
    return `<span class="sub1-pill neutral">Sin responder</span>`;
  }

  // ==========================================
  // PESTAÑA 1: ELLA RESPONDE LAS 5 DE FABIÁN
  // ==========================================
  function htmlTabResponder(esc, parrafoHtml) {
    const lista = deFabian();
    if (!lista.length) {
      return `<div class="sub1-empty">Aún no hay preguntas cargadas en Supabase. Ejecuta el SQL de <strong>reto_preguntas</strong> para crearlas.</div>`;
    }

    const hayEditables = lista.some((q) => q.es_correcta === null);

    const cards = lista
      .map((q, idx) => {
        const bloqueada = q.es_correcta !== null;
        const respActual = q.respuesta ?? "";
        let controlHtml = "";

        if (bloqueada) {
          controlHtml = `
            <div class="sub1-answer-box">
              <strong>Tu respuesta:</strong> ${parrafoHtml(respActual || "—")}
              ${q.comentario ? `<div class="sub1-comment">Nota de Fabián: ${parrafoHtml(q.comentario)}</div>` : ""}
            </div>
          `;
        } else if (q.tipo === "multiple") {
          controlHtml = `
            <div class="options">
              ${q.opciones
                .map(
                  (op) => `
                    <button
                      type="button"
                      class="opt-btn${String(op) === String(respActual) ? " active" : ""}"
                      data-resp-qid="${esc(q.id)}"
                      data-valor="${esc(op)}">
                      ${esc(op)}
                    </button>
                  `
                )
                .join("")}
            </div>
          `;
        } else {
          controlHtml = `
            <input
              type="text"
              class="sub1-input"
              maxlength="300"
              data-resp-input="${esc(q.id)}"
              placeholder="Escribe tu respuesta aquí..."
              value="${esc(respActual)}" />
          `;
        }

        return `
          <div class="sub1-q-card">
            <div class="sub1-q-head">
              <span class="sub1-q-num">Pregunta ${idx + 1} de ${lista.length}</span>
              ${pillEstadoHtml(q)}
            </div>
            <p class="sub1-q-text">${parrafoHtml(q.pregunta)}</p>
            ${controlHtml}
          </div>
        `;
      })
      .join("");

    return `
      <div class="sub1-top-bar">
        <h3 class="sub1-section-title">¿Qué tanto me conoces?</h3>
        <button type="button" class="sub1-refresh-btn" id="btnSub1Refresh">↻ Actualizar</button>
      </div>
      <div class="sub1-list">${cards}</div>
      ${
        hayEditables
          ? `<button type="button" class="primary" id="btnSub1GuardarRespuestas" style="width:100%;">Guardar mis respuestas ✨</button>`
          : `<div class="sub1-empty">Todas tus respuestas ya fueron calificadas. Revisa la pestaña <strong>Resultados</strong> 🏆</div>`
      }
    `;
  }

  // ==========================================
  // PESTAÑA 2: ELLA CREA SUS 5 PREGUNTAS
  // ==========================================
  function htmlTabCrear(esc, parrafoHtml) {
    const mias = dePrincesa();
    const puedeAgregar = mias.length < MAX_PREGUNTAS_ELLA;

    const builderHtml = puedeAgregar
      ? `
        <div class="sub1-builder">
          <div class="sub1-field">
            <label for="sub1NuevaPregunta">Nueva pregunta (${mias.length + 1} de ${MAX_PREGUNTAS_ELLA})</label>
            <input
              type="text"
              id="sub1NuevaPregunta"
              class="sub1-input"
              maxlength="240"
              placeholder="Ej: ¿Cuál es mi comida favorita?"
              value="${esc(s1.formPregunta)}" />
          </div>

          <div class="sub1-field">
            <label>Tipo de respuesta</label>
            <div class="sub1-type-row">
              <button type="button" class="opt-btn${s1.formTipo === "abierta" ? " active" : ""}" data-form-tipo="abierta">✍️ Abierta</button>
              <button type="button" class="opt-btn${s1.formTipo === "multiple" ? " active" : ""}" data-form-tipo="multiple">🔘 Opción múltiple</button>
            </div>
          </div>

          ${
            s1.formTipo === "multiple"
              ? `
                <div class="sub1-field">
                  <label>Opciones (${s1.formOpciones.length}/${MAX_OPCIONES} máximo)</label>
                  <div id="sub1OpcionesWrap">
                    ${s1.formOpciones
                      .map(
                        (op, i) => `
                          <div class="sub1-opt-row">
                            <input
                              type="text"
                              class="sub1-input"
                              maxlength="120"
                              data-form-opt="${i}"
                              placeholder="Opción ${i + 1}"
                              value="${esc(op)}" />
                            ${
                              s1.formOpciones.length > 2
                                ? `<button type="button" class="sub1-opt-del" data-del-opt="${i}" title="Quitar opción">✕</button>`
                                : ""
                            }
                          </div>
                        `
                      )
                      .join("")}
                  </div>
                  ${
                    s1.formOpciones.length < MAX_OPCIONES
                      ? `<button type="button" class="sub1-opt-add" id="btnSub1AddOpt">+ Agregar opción (${s1.formOpciones.length}/${MAX_OPCIONES})</button>`
                      : ""
                  }
                </div>
              `
              : ""
          }

          <button type="button" class="primary" id="btnSub1CrearPregunta" style="width:100%;">
            Guardar pregunta para Fabián 💌
          </button>
        </div>
      `
      : `<div class="sub1-empty">¡Listo! Ya creaste tus ${MAX_PREGUNTAS_ELLA} preguntas para Fabián :3</div>`;

    const listaHtml = mias.length
      ? `
        <div class="sub1-list">
          ${mias
            .map(
              (q, i) => `
                <div class="sub1-q-card">
                  <div class="sub1-q-head">
                    <span class="sub1-q-num">Tu pregunta ${i + 1} • ${q.tipo === "multiple" ? "Múltiple" : "Abierta"}</span>
                    ${
                      !q.respuesta
                        ? `<button type="button" class="sub1-del-q" data-del-qid="${esc(q.id)}">Eliminar</button>`
                        : pillEstadoHtml(q)
                    }
                  </div>
                  <p class="sub1-q-text">${parrafoHtml(q.pregunta)}</p>
                  ${
                    q.tipo === "multiple" && q.opciones.length
                      ? `<div class="sub1-answer-box"><strong>Opciones:</strong> ${esc(q.opciones.join(" · "))}</div>`
                      : ""
                  }
                </div>
              `
            )
            .join("")}
        </div>
      `
      : `<div class="sub1-empty">Todavía no me has dejado preguntas. ¡Anímate a ponerme a prueba!</div>`;

    return `
      <div class="sub1-top-bar">
        <h3 class="sub1-section-title">Tus preguntas para mí (${mias.length}/${MAX_PREGUNTAS_ELLA})</h3>
        <button type="button" class="sub1-refresh-btn" id="btnSub1Refresh">↻ Actualizar</button>
      </div>
      ${builderHtml}
      ${listaHtml}
    `;
  }

  // ==========================================
  // PESTAÑA 3: CALIFICACIONES (+ PANEL FABIÁN)
  // ==========================================
  function htmlTarjetasCalificar(lista, quienRespondio, esc, parrafoHtml) {
    if (!lista.length) {
      return `<div class="sub1-empty">Aún no hay preguntas aquí.</div>`;
    }

    return `
      <div class="sub1-list">
        ${lista
          .map((q, idx) => {
            const tieneResp = Boolean(q.respuesta && String(q.respuesta).trim());
            return `
              <div class="sub1-q-card" data-grade-card="${esc(q.id)}">
                <div class="sub1-q-head">
                  <span class="sub1-q-num">Pregunta ${idx + 1}</span>
                  ${pillEstadoHtml(q)}
                </div>
                <p class="sub1-q-text">${parrafoHtml(q.pregunta)}</p>
                ${
                  tieneResp
                    ? `
                      <div class="sub1-answer-box">
                        <strong>Respuesta de ${esc(quienRespondio)}:</strong> ${parrafoHtml(q.respuesta)}
                      </div>
                      <div class="sub1-grade-row">
                        <button type="button" class="sub1-grade-btn ok${q.es_correcta === true ? " active" : ""}" data-grade-val="true" data-grade-qid="${esc(q.id)}">✓ Correcta</button>
                        <button type="button" class="sub1-grade-btn bad${q.es_correcta === false ? " active" : ""}" data-grade-val="false" data-grade-qid="${esc(q.id)}">✗ Incorrecta</button>
                      </div>
                      <input
                        type="text"
                        class="sub1-input"
                        maxlength="240"
                        data-grade-comment="${esc(q.id)}"
                        placeholder="Comentario opcional (ej: casi le atinas jaja)..."
                        value="${esc(q.comentario || "")}" />
                      <button type="button" class="secondary" style="width:100%;margin-top:8px;" data-save-grade="${esc(q.id)}">
                        Guardar calificación
                      </button>
                    `
                    : `<div class="sub1-answer-box">${esc(quienRespondio)} todavía no ha respondido esta pregunta.</div>`
                }
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function htmlPanelFabian(esc, parrafoHtml) {
    if (!s1.esFabian) {
      return `
        <div class="sub1-admin-wrap">
          <button type="button" class="sub1-admin-toggle" id="btnSub1TogglePin">🔒 Panel de Fabián</button>
          ${
            s1.mostrarPin
              ? `
                <div class="sub1-admin-box">
                  <div class="sub1-field" style="margin-bottom:0;">
                    <label for="sub1PinInput">Ingresa tu PIN para calificar y responder</label>
                    <div class="sub1-pin-row">
                      <input type="password" id="sub1PinInput" class="sub1-input" placeholder="PIN..." />
                      <button type="button" class="primary" id="btnSub1EntrarPin">Entrar</button>
                    </div>
                  </div>
                </div>
              `
              : ""
          }
        </div>
      `;
    }

    const deElla = dePrincesa();
    const responderDeEllaHtml = deElla.length
      ? `
        <div class="sub1-list">
          ${deElla
            .map((q, idx) => {
              const bloqueada = q.es_correcta !== null;
              const respActual = q.respuesta ?? "";
              let control = "";
              if (bloqueada) {
                control = `<div class="sub1-answer-box"><strong>Tu respuesta:</strong> ${parrafoHtml(respActual)}</div>`;
              } else if (q.tipo === "multiple") {
                control = `
                  <div class="options">
                    ${q.opciones
                      .map(
                        (op) => `
                          <button type="button" class="opt-btn${String(op) === String(respActual) ? " active" : ""}" data-fabian-qid="${esc(q.id)}" data-valor="${esc(op)}">${esc(op)}</button>
                        `
                      )
                      .join("")}
                  </div>
                `;
              } else {
                control = `<input type="text" class="sub1-input" data-fabian-input="${esc(q.id)}" placeholder="Tu respuesta..." value="${esc(respActual)}" />`;
              }
              return `
                <div class="sub1-q-card">
                  <div class="sub1-q-head">
                    <span class="sub1-q-num">Pregunta de ella #${idx + 1}</span>
                    ${pillEstadoHtml(q)}
                  </div>
                  <p class="sub1-q-text">${parrafoHtml(q.pregunta)}</p>
                  ${control}
                </div>
              `;
            })
            .join("")}
        </div>
        ${
          deElla.some((q) => q.es_correcta === null)
            ? `<button type="button" class="primary" id="btnSub1FabianGuardarResp" style="width:100%;margin-bottom:16px;">Guardar mis respuestas (Fabián)</button>`
            : ""
        }
      `
      : `<div class="sub1-empty">Ella aún no te ha dejado preguntas.</div>`;

    return `
      <div class="sub1-admin-wrap">
        <div class="sub1-admin-box">
          <div class="sub1-top-bar">
            <h3 class="sub1-section-title">🔓 Panel de Fabián</h3>
            <button type="button" class="sub1-admin-toggle" id="btnSub1SalirFabian">Cerrar panel</button>
          </div>

          <p class="card-parrafo" style="margin-bottom:10px;"><strong>1. Responder preguntas de Princesa:</strong></p>
          ${responderDeEllaHtml}

          <p class="card-parrafo" style="margin:14px 0 10px;"><strong>2. Calificar respuestas de Princesa:</strong></p>
          ${htmlTarjetasCalificar(deFabian(), "Princesa", esc, parrafoHtml)}

          <div class="sub1-danger-zone">
            ${
              s1.confirmarReset
                ? `
                  <div class="sub1-confirm-box">
                    <p>¿Seguro que quieres reiniciar todo? Se limpiarán tus 5 preguntas (sin borrarlas) y se eliminarán todas las preguntas creadas por Princesa.</p>
                    <div class="sub1-confirm-row">
                      <button type="button" class="secondary" id="btnSub1CancelarReset">Cancelar</button>
                      <button type="button" class="sub1-danger-btn solid" id="btnSub1ConfirmarReset">Sí, reiniciar todo</button>
                    </div>
                  </div>
                `
                : `<button type="button" class="sub1-danger-btn" id="btnSub1PedirReset">🗑️ Reiniciar todo el reto</button>`
            }
          </div>
        </div>
      </div>
    `;
  }

  function htmlTabCalificar(esc, parrafoHtml) {
    const deElla = dePrincesa();
    return `
      <div class="sub1-top-bar">
        <h3 class="sub1-section-title">Califica las respuestas de Fabián</h3>
        <button type="button" class="sub1-refresh-btn" id="btnSub1Refresh">↻ Actualizar</button>
      </div>
      ${
        deElla.length
          ? htmlTarjetasCalificar(deElla, "Fabián", esc, parrafoHtml)
          : `<div class="sub1-empty">Primero crea tus preguntas en la pestaña <strong>Pregúntame</strong> para poder calificar a Fabián :3</div>`
      }
      ${htmlPanelFabian(esc, parrafoHtml)}
    `;
  }

  // ==========================================
  // PESTAÑA 4: RESULTADOS FINALES
  // ==========================================
  function htmlTabResultados(esc, parrafoHtml) {
    const fabQs = deFabian();
    const priQs = dePrincesa();

    const priOk = fabQs.filter((q) => q.es_correcta === true).length;
    const priCal = fabQs.filter((q) => q.es_correcta !== null).length;

    const fabOk = priQs.filter((q) => q.es_correcta === true).length;
    const fabCal = priQs.filter((q) => q.es_correcta !== null).length;

    const todoListo =
      fabQs.length > 0 &&
      priQs.length > 0 &&
      priCal === fabQs.length &&
      fabCal === priQs.length;

    let banner = "Reto en progreso: aún faltan preguntas, respuestas o calificaciones.";
    if (todoListo) {
      if (priOk > fabOk) banner = `👑 ¡Ganó Princesa con ${priOk} aciertos contra ${fabOk}!`;
      else if (fabOk > priOk) banner = `🏆 ¡Ganó Fabián con ${fabOk} aciertos contra ${priOk}!`;
      else banner = `✨ ¡Empate perfecto (${priOk} a ${fabOk})! Se conocen demasiado bien.`;
    }

    const resumenBloque = (titulo, lista, respondio) => `
      <h3 class="sub1-section-title" style="margin:14px 0 10px;">${esc(titulo)}</h3>
      ${
        lista.length
          ? `
            <div class="sub1-list">
              ${lista
                .map(
                  (q, idx) => `
                    <div class="sub1-q-card">
                      <div class="sub1-q-head">
                        <span class="sub1-q-num">Pregunta ${idx + 1}</span>
                        ${pillEstadoHtml(q)}
                      </div>
                      <p class="sub1-q-text">${parrafoHtml(q.pregunta)}</p>
                      <div class="sub1-answer-box">
                        <strong>${esc(respondio)}:</strong> ${parrafoHtml(q.respuesta || "Sin responder aún")}
                        ${q.comentario ? `<div class="sub1-comment">Nota: ${parrafoHtml(q.comentario)}</div>` : ""}
                      </div>
                    </div>
                  `
                )
                .join("")}
            </div>
          `
          : `<div class="sub1-empty">Todavía no hay preguntas en esta sección.</div>`
      }
    `;

    return `
      <div class="sub1-top-bar">
        <h3 class="sub1-section-title">Marcador final</h3>
        <button type="button" class="sub1-refresh-btn" id="btnSub1Refresh">↻ Actualizar</button>
      </div>

      <div class="sub1-score-grid">
        <div class="sub1-score-card pink">
          <div class="sub1-score-name">Princesa</div>
          <div class="sub1-score-num">${priOk} / ${fabQs.length}</div>
          <div class="sub1-score-sub">${priCal} de ${fabQs.length} calificadas</div>
        </div>
        <div class="sub1-score-card">
          <div class="sub1-score-name">Fabián</div>
          <div class="sub1-score-num">${fabOk} / ${priQs.length || MAX_PREGUNTAS_ELLA}</div>
          <div class="sub1-score-sub">${fabCal} de ${priQs.length} calificadas</div>
        </div>
      </div>

      <div class="sub1-winner-banner">${esc(banner)}</div>

      ${resumenBloque("Preguntas sobre Fabián", fabQs, "Princesa")}
      ${resumenBloque("Preguntas de Princesa", priQs, "Fabián")}
    `;
  }

  // ==========================================
  // RENDER PRINCIPAL Y EVENTOS
  // ==========================================
  async function render(ctx) {
    ctxActual = ctx;
    const { esc, parrafoHtml, botonVolverHomeHtml, vincularBotonVolverHome, setStatus, navegarA } = ctx;
    const card = document.getElementById("mainCard");
    if (!card) return;

    if (!s1.cargado && !s1.cargando) {
      card.innerHTML = `
        <div class="card-progress-track"><div class="card-progress-fill" style="width:100%"></div></div>
        <div class="card-anim">
          ${botonVolverHomeHtml()}
          <span class="card-badge">Reto 5 vs 5</span>
          <h2 class="card-title">¿Qué tanto nos conocemos?</h2>
          <p class="card-parrafo">Cargando preguntas desde Supabase...</p>
        </div>
      `;
      vincularBotonVolverHome();
      await cargarDatos(ctx);
    }

    let cuerpoTab = "";
    if (s1.tab === "responder") cuerpoTab = htmlTabResponder(esc, parrafoHtml);
    else if (s1.tab === "crear") cuerpoTab = htmlTabCrear(esc, parrafoHtml);
    else if (s1.tab === "calificar") cuerpoTab = htmlTabCalificar(esc, parrafoHtml);
    else cuerpoTab = htmlTabResultados(esc, parrafoHtml);

    card.innerHTML = `
      <div class="card-progress-track">
        <div class="card-progress-fill" style="width:100%"></div>
      </div>
      <div class="card-anim">
        ${botonVolverHomeHtml()}
        <span class="card-badge">Reto 5 vs 5</span>
        <h2 class="card-title">¿Qué tanto nos conocemos?</h2>
        <p class="card-parrafo">Responde mis 5 preguntas, déjame 5 preguntas tuyas y al final vemos quién acertó más, princesa :3</p>

        <div class="sub1-tabs">
          <button type="button" class="sub1-tab-btn${s1.tab === "responder" ? " active" : ""}" data-sub1-tab="responder">🎯 Sobre mí</button>
          <button type="button" class="sub1-tab-btn${s1.tab === "crear" ? " active" : ""}" data-sub1-tab="crear">✍️ Pregúntame</button>
          <button type="button" class="sub1-tab-btn${s1.tab === "calificar" ? " active" : ""}" data-sub1-tab="calificar">✅ Calificar</button>
          <button type="button" class="sub1-tab-btn${s1.tab === "resultados" ? " active" : ""}" data-sub1-tab="resultados">🏆 Resultados</button>
        </div>

        ${cuerpoTab}

        <button type="button" id="btnSub1HomeBottom" class="secondary" style="width:100%;margin-top:12px;">
          ${esc(ctx.t("hub.volver"))}
        </button>
      </div>
    `;

    vincularBotonVolverHome();
    document.getElementById("btnSub1HomeBottom")?.addEventListener("click", () => navegarA("#home"));

    // Cambio de pestañas
    card.querySelectorAll("[data-sub1-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s1.tab = btn.dataset.sub1Tab;
        render(ctx);
      });
    });

    // Actualizar desde Supabase
    document.getElementById("btnSub1Refresh")?.addEventListener("click", async () => {
      await cargarDatos(ctx);
      render(ctx);
    });

    // --- Eventos Tab 1: Responder ---
    card.querySelectorAll("[data-resp-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.respQid;
        card.querySelectorAll(`[data-resp-qid="${qid}"]`).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    document.getElementById("btnSub1GuardarRespuestas")?.addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      setStatus("Guardando tus respuestas...");
      try {
        const editables = deFabian().filter((q) => q.es_correcta === null);
        for (const q of editables) {
          let val = "";
          if (q.tipo === "multiple") {
            val = card.querySelector(`[data-resp-qid="${q.id}"].active`)?.dataset.valor || "";
          } else {
            val = card.querySelector(`[data-resp-input="${q.id}"]`)?.value.trim() || "";
          }
          if (val !== (q.respuesta || "")) {
            await actualizarFila(q.id, { respuesta: val || null });
          }
        }
        await cargarDatos(ctx, true);
        setStatus("Respuestas guardadas mi amor ✓", "ok");
        render(ctx);
      } catch (err) {
        setStatus(`Error al guardar: ${err.message}`, "error");
        btn.disabled = false;
      }
    });

    // --- Eventos Tab 2: Crear preguntas ---
    document.getElementById("sub1NuevaPregunta")?.addEventListener("input", (e) => {
      s1.formPregunta = e.target.value;
    });

    card.querySelectorAll("[data-form-tipo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        s1.formTipo = btn.dataset.formTipo;
        render(ctx);
      });
    });

    card.querySelectorAll("[data-form-opt]").forEach((inp) => {
      inp.addEventListener("input", (e) => {
        const idx = Number(inp.dataset.formOpt);
        s1.formOpciones[idx] = e.target.value;
      });
    });

    card.querySelectorAll("[data-del-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.delOpt);
        if (s1.formOpciones.length > 2) {
          s1.formOpciones.splice(idx, 1);
          render(ctx);
        }
      });
    });

    document.getElementById("btnSub1AddOpt")?.addEventListener("click", () => {
      if (s1.formOpciones.length < MAX_OPCIONES) {
        s1.formOpciones.push("");
        render(ctx);
      }
    });

    document.getElementById("btnSub1CrearPregunta")?.addEventListener("click", async (e) => {
      const texto = s1.formPregunta.trim();
      if (!texto) {
        setStatus("Escribe primero la pregunta, princesa.", "error");
        return;
      }

      let opcionesLimpias = [];
      if (s1.formTipo === "multiple") {
        opcionesLimpias = s1.formOpciones.map((o) => o.trim()).filter(Boolean);
        if (opcionesLimpias.length < 2) {
          setStatus("Agrega al menos 2 opciones para una pregunta múltiple.", "error");
          return;
        }
        if (opcionesLimpias.length > MAX_OPCIONES) {
          opcionesLimpias = opcionesLimpias.slice(0, MAX_OPCIONES);
        }
      }

      const btn = e.currentTarget;
      btn.disabled = true;
      setStatus("Guardando pregunta...");
      try {
        const mias = dePrincesa();
        const sigOrden = mias.reduce((max, q) => Math.max(max, Number(q.orden) || 0), 0) + 1;
        await crearPreguntaFila({
          creador: "princesa",
          orden: sigOrden,
          pregunta: texto,
          tipo: s1.formTipo,
          opciones: opcionesLimpias
        });
        s1.formPregunta = "";
        s1.formTipo = "abierta";
        s1.formOpciones = ["", ""];
        await cargarDatos(ctx, true);
        setStatus("Pregunta guardada ✓", "ok");
        render(ctx);
      } catch (err) {
        setStatus(`Error al crear pregunta: ${err.message}`, "error");
        btn.disabled = false;
      }
    });

    card.querySelectorAll("[data-del-qid]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        setStatus("Eliminando pregunta...");
        try {
          await borrarPreguntaFila(btn.dataset.delQid);
          await cargarDatos(ctx, true);
          setStatus("Pregunta eliminada ✓", "ok");
          render(ctx);
        } catch (err) {
          setStatus(`Error al eliminar: ${err.message}`, "error");
          btn.disabled = false;
        }
      });
    });

    // --- Eventos Tab 3: Calificar + Panel Fabián ---
    card.querySelectorAll("[data-grade-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.gradeQid;
        card.querySelectorAll(`[data-grade-qid="${qid}"]`).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    card.querySelectorAll("[data-save-grade]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const qid = btn.dataset.saveGrade;
        const activo = card.querySelector(`[data-grade-qid="${qid}"].active`);
        if (!activo) {
          setStatus("Marca primero si es Correcta o Incorrecta.", "error");
          return;
        }
        const esCorrecta = activo.dataset.gradeVal === "true";
        const comentario = card.querySelector(`[data-grade-comment="${qid}"]`)?.value.trim() || "";

        btn.disabled = true;
        setStatus("Guardando calificación...");
        try {
          await actualizarFila(qid, { es_correcta: esCorrecta, comentario });
          await cargarDatos(ctx, true);
          setStatus("Calificación guardada ✓", "ok");
          render(ctx);
        } catch (err) {
          setStatus(`Error al calificar: ${err.message}`, "error");
          btn.disabled = false;
        }
      });
    });

    document.getElementById("btnSub1TogglePin")?.addEventListener("click", () => {
      s1.mostrarPin = !s1.mostrarPin;
      render(ctx);
    });

    const validarPin = () => {
      const val = document.getElementById("sub1PinInput")?.value.trim() || "";
      if (val === PIN_FABIAN) {
        s1.esFabian = true;
        s1.mostrarPin = false;
        setStatus("");
        render(ctx);
      } else {
        setStatus("PIN incorrecto.", "error");
      }
    };

    document.getElementById("btnSub1EntrarPin")?.addEventListener("click", validarPin);
    document.getElementById("sub1PinInput")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") validarPin();
    });

    document.getElementById("btnSub1SalirFabian")?.addEventListener("click", () => {
      s1.esFabian = false;
      s1.confirmarReset = false;
      render(ctx);
    });

    document.getElementById("btnSub1PedirReset")?.addEventListener("click", () => {
      s1.confirmarReset = true;
      render(ctx);
    });

    document.getElementById("btnSub1CancelarReset")?.addEventListener("click", () => {
      s1.confirmarReset = false;
      render(ctx);
    });

    document.getElementById("btnSub1ConfirmarReset")?.addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      setStatus("Reiniciando todo el reto...");
      try {
        await reiniciarTodoFila();
        s1.confirmarReset = false;
        s1.formPregunta = "";
        s1.formTipo = "abierta";
        s1.formOpciones = ["", ""];
        await cargarDatos(ctx, true);
        setStatus("Reto reiniciado desde cero ✓", "ok");
        render(ctx);
      } catch (err) {
        setStatus(`Error al reiniciar: ${err.message}`, "error");
        btn.disabled = false;
      }
    });

    // Respuestas de Fabián dentro de su panel
    card.querySelectorAll("[data-fabian-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.fabianQid;
        card.querySelectorAll(`[data-fabian-qid="${qid}"]`).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      });
    });

    document.getElementById("btnSub1FabianGuardarResp")?.addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      setStatus("Guardando tus respuestas...");
      try {
        const editables = dePrincesa().filter((q) => q.es_correcta === null);
        for (const q of editables) {
          let val = "";
          if (q.tipo === "multiple") {
            val = card.querySelector(`[data-fabian-qid="${q.id}"].active`)?.dataset.valor || "";
          } else {
            val = card.querySelector(`[data-fabian-input="${q.id}"]`)?.value.trim() || "";
          }
          if (val !== (q.respuesta || "")) {
            await actualizarFila(q.id, { respuesta: val || null });
          }
        }
        await cargarDatos(ctx, true);
        setStatus("Tus respuestas quedaron guardadas ✓", "ok");
        render(ctx);
      } catch (err) {
        setStatus(`Error al guardar: ${err.message}`, "error");
        btn.disabled = false;
      }
    });
  }

  function obtenerBadgeHub() {
    if (!s1.cargado) return "5 vs 5";
    const total = deFabian().length;
    const resp = deFabian().filter((q) => q.respuesta && String(q.respuesta).trim()).length;
    return total ? `${resp}/${total} listas` : "5 vs 5";
  }

  window.Sub1 = {
    cargarDatos,
    render,
    obtenerBadgeHub
  };
})();