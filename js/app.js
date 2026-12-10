// ==========================================
// 1. CONFIGURACIÓN
// ==========================================
const SUPABASE_URL = "https://ruetqfjscrsupixkfytk.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_DaI-wwbfSjbUTuJl6h-BTQ_P_Hh1Ef7";
const TABLA_PRODUCTOS = "productos_publicos";
const TABLA_RESPUESTAS = "calificaciones";
const RUTA_JSON_TEXTOS = "./text/Manwhatxt.json";

const state = {
  textosJson: {},
  productos: [],
  indiceActual: 0,
  respuestasGuardadas: {},
  pantalla: "inicio", // "inicio" | "tarjeta" | "final"
  ultimoEstado: ""
};

// ==========================================
// 2. UTILIDADES DE TEXTO Y PLANTILLAS
// ==========================================
function getPath(ruta) {
  const partes = String(ruta || "").split(".");
  let actual = state.textosJson;
  for (const parte of partes) {
    if (actual && Object.prototype.hasOwnProperty.call(actual, parte)) {
      actual = actual[parte];
    } else {
      return undefined;
    }
  }
  return actual;
}

function t(ruta, fallback = "") {
  const valor = getPath(ruta);
  return typeof valor === "string" || typeof valor === "number"
    ? String(valor)
    : fallback;
}

function arr(ruta, fallback = []) {
  const valor = getPath(ruta);
  return Array.isArray(valor) ? valor : fallback;
}

function fmt(plantilla, vars = {}) {
  return String(plantilla ?? "").replace(/\{(\w+)\}/g, (_, k) =>
    Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : `{${k}}`
  );
}

function escapeHtml(valor) {
  return String(valor ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(valor) {
  return escapeHtml(valor).replace(/`/g, "&#96;");
}

function formatearParrafo(texto) {
  return escapeHtml(texto).replace(/\n/g, "<br>");
}

function setStatus(mensaje, esOk = false) {
  const statusEl = document.getElementById("statusText");
  state.ultimoEstado = mensaje || "";
  if (!statusEl) return;
  statusEl.textContent = state.ultimoEstado;
  statusEl.classList.toggle("ok", Boolean(esOk));
}

// ==========================================
// 3. HELPER DE SUPABASE (CON TIMEOUT)
// ==========================================
function baseSupabaseUrl() {
  return String(SUPABASE_URL || "")
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/rest\/v1$/i, "");
}

function supabaseConfigurado() {
  const url = baseSupabaseUrl();
  return Boolean(
    url &&
      SUPABASE_ANON_KEY &&
      !url.includes("PEGA_AQUI") &&
      !SUPABASE_ANON_KEY.includes("PEGA_AQUI")
  );
}

function supabaseHeaders(extra = {}) {
  const headers = {
    apikey: SUPABASE_ANON_KEY,
    "Content-Type": "application/json",
    ...extra
  };
  if (!String(SUPABASE_ANON_KEY).startsWith("sb_publishable_")) {
    headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
  }
  return headers;
}

async function sbFetch(tabla, query = "", opciones = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const sufijoQuery = query ? `?${query.replace(/^\?/, "")}` : "";
  const url = `${baseSupabaseUrl()}/rest/v1/${encodeURIComponent(tabla)}${sufijoQuery}`;

  try {
    return await fetch(url, {
      ...opciones,
      headers: supabaseHeaders(opciones.headers || {}),
      signal: controller.signal
    });
  } finally {
    clearTimeout(timer);
  }
}

// ==========================================
// 4. CARGA DE TEXTOS DESDE JSON
// ==========================================
async function cargarTextosJson() {
  try {
    const resp = await fetch(RUTA_JSON_TEXTOS, { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    state.textosJson = await resp.json();
  } catch (err) {
    console.warn("No se pudo cargar Manwhatxt.json, usando respaldos:", err);
    state.textosJson = {};
  }

  const tituloPestana = t("meta.tituloPestana");
  if (tituloPestana) {
    document.title = tituloPestana;
  }

  const tituloApp = document.getElementById("tituloApp");
  if (tituloApp) {
    tituloApp.textContent = t("header.tituloApp", "El regalo de mi princesa");
  }

  const musicaTitulo = document.getElementById("musicaTitulo");
  if (musicaTitulo) {
    const sub = t("musica.subtitulo", ":3");
    musicaTitulo.textContent = sub.startsWith("♫") ? sub : `♫ ${sub}`;
  }
}

// ==========================================
// 5. HOVER + TOQUE EN PERSONAJES
// ==========================================
function configurarHoverPersonajes() {
  const overlay = document.getElementById("overlayPersonaje");
  const textoBox = document.getElementById("textoPersonajeCentro");
  const izq = document.querySelector(".personaje-izq");
  const der = document.querySelector(".personaje-der");

  if (!overlay || !textoBox) return;

  let personajeActivo = null;

  function mostrar(mensaje, elemento) {
    if (!mensaje) return;
    personajeActivo = elemento || null;
    textoBox.innerHTML = formatearParrafo(mensaje);
    overlay.classList.add("activo");
    textoBox.classList.add("activo");
  }

  function ocultar() {
    personajeActivo = null;
    overlay.classList.remove("activo");
    textoBox.classList.remove("activo");
  }

  function vincularPersonaje(el, rutaTexto) {
    if (!el) return;
    const obtenerMsg = () => t(rutaTexto, "");

    el.addEventListener("mouseenter", () => mostrar(obtenerMsg(), el));
    el.addEventListener("mouseleave", ocultar);
    el.addEventListener("focus", () => mostrar(obtenerMsg(), el));
    el.addEventListener("blur", ocultar);
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      if (personajeActivo === el && textoBox.classList.contains("activo")) {
        ocultar();
      } else {
        mostrar(obtenerMsg(), el);
      }
    });
  }

  vincularPersonaje(izq, "personajes.jinx");
  vincularPersonaje(der, "personajes.isha");

  overlay.addEventListener("click", ocultar);
  textoBox.addEventListener("click", ocultar);
}

// ==========================================
// 6. REPRODUCTOR Y BOTÓN DE MÚSICA
// ==========================================
function configurarMusica() {
  const btn = document.getElementById("toggleMusicBtn");
  const embedBox = document.getElementById("musicEmbed");
  if (!btn || !embedBox) return;

  const textoOcultar = t("musica.ocultar", "ShuShu");
  const textoMostrar = t("musica.mostrar", "I love You");
  const tituloIframe = t("musica.tituloIframe", "Playlist para ti mi princesa");
  const spotifyUrl = t("musica.spotifyUrl", "");

  let iframe = embedBox.querySelector("iframe");

  if (!iframe && spotifyUrl) {
    embedBox.innerHTML = `
      <iframe
        src="${escapeAttr(spotifyUrl)}"
        title="${escapeAttr(tituloIframe)}"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy">
      </iframe>
    `;
    iframe = embedBox.querySelector("iframe");
  } else if (iframe && tituloIframe) {
    iframe.title = tituloIframe;
  }

  const visibleInicial = embedBox.style.display !== "none";
  btn.setAttribute("aria-expanded", String(visibleInicial));
  btn.textContent = visibleInicial ? textoOcultar : textoMostrar;

  btn.addEventListener("click", () => {
    const estaOculto = embedBox.style.display === "none";
    embedBox.style.display = estaOculto ? "block" : "none";
    btn.setAttribute("aria-expanded", String(estaOculto));
    btn.textContent = estaOculto ? textoOcultar : textoMostrar;
  });
}

// ==========================================
// 7. SUPABASE REST (LECTURA Y UPSERT)
// ==========================================
async function cargarProductos() {
  if (!supabaseConfigurado()) return;
  const resp = await sbFetch(TABLA_PRODUCTOS, "select=id,nombre,categoria,imagen_url&order=id.asc");
  if (!resp.ok) {
    const detalle = await resp.text();
    throw new Error(
      fmt(t("estados.errorCargarProductos", "Error al cargar productos: {error}"), {
        error: `${resp.status} ${detalle}`
      })
    );
  }
  const data = await resp.json();
  state.productos = Array.isArray(data) ? data : [];
}

async function cargarRespuestasPrevias() {
  if (!supabaseConfigurado()) return;
  const resp = await sbFetch(
    TABLA_RESPUESTAS,
    "select=producto_id,utilidad,deseo,compatibilidad,tiene_similar,nota"
  );
  if (!resp.ok) return;
  const data = await resp.json();
  if (!Array.isArray(data)) return;

  state.respuestasGuardadas = {};
  for (const fila of data) {
    if (fila.producto_id !== undefined && fila.producto_id !== null) {
      state.respuestasGuardadas[String(fila.producto_id)] = fila;
    }
  }
}

async function guardarRespuestaActual() {
  const prod = state.productos[state.indiceActual];
  if (!prod) return false;

  const card = document.getElementById("mainCard");
  const utilidadEl = document.getElementById("utilidadRange");
  const deseoEl = document.getElementById("deseoRange");
  const compatibilidadActiva = card
    ? card.querySelector('[data-grupo="compatibilidad"].active')
    : null;
  const similarActiva = card
    ? card.querySelector('[data-grupo="similar"].active')
    : null;
  const notaEl = document.getElementById("notaExtraInput");

  const payload = {
    producto_id: prod.id,
    utilidad: utilidadEl ? Number(utilidadEl.value) : null,
    deseo: deseoEl ? Number(deseoEl.value) : null,
    compatibilidad: compatibilidadActiva ? compatibilidadActiva.dataset.valor : null,
    tiene_similar: similarActiva ? similarActiva.dataset.valor : null,
    nota: notaEl ? notaEl.value.trim() : "",
    actualizado_en: new Date().toISOString()
  };

  if (!supabaseConfigurado()) {
    state.respuestasGuardadas[String(prod.id)] = payload;
    setStatus(t("estados.guardadoOk", "Guardado mi amor ✓"), true);
    return true;
  }

  setStatus(t("estados.guardando", "Guardando sara.exe..."));

  const resp = await sbFetch(TABLA_RESPUESTAS, "on_conflict=producto_id", {
    method: "POST",
    headers: {
      Prefer: "resolution=merge-duplicates,return=minimal"
    },
    body: JSON.stringify(payload)
  });

  if (!resp.ok) {
    const detalle = await resp.text();
    setStatus(
      fmt(t("estados.errorGuardar", "Error al guardar: {error}"), {
        error: detalle || resp.status
      })
    );
    return false;
  }

  state.respuestasGuardadas[String(prod.id)] = payload;
  setStatus(t("estados.guardadoOk", "Guardado mi amor ✓"), true);
  return true;
}

// ==========================================
// 8. RENDERIZADO DE PANTALLAS Y TARJETAS
// ==========================================
function contarRespuestasValidas() {
  const idsValidos = new Set(state.productos.map((p) => String(p.id)));
  return Object.keys(state.respuestasGuardadas).filter((id) => idsValidos.has(id)).length;
}

function actualizarProgreso() {
  const progEl = document.getElementById("progresoText");
  if (!progEl) return;

  if (state.pantalla === "final") {
    progEl.textContent = t("header.completado", "Completado, mi amor");
    return;
  }

  if (!state.productos.length) {
    progEl.textContent = t("header.sinProductos", "0 productos");
    return;
  }

  if (state.pantalla === "inicio") {
    progEl.textContent = fmt(
      t("header.productosListos", "{total} productos listos, mi amor"),
      { total: state.productos.length }
    );
  } else {
    progEl.textContent = fmt(
      t("header.progresoProducto", "Producto {actual} de {total}, mi amor"),
      { actual: state.indiceActual + 1, total: state.productos.length }
    );
  }
}

function renderBienvenida(preservarEstado = false) {
  state.pantalla = "inicio";
  actualizarProgreso();

  const card = document.getElementById("mainCard");
  if (!card) return;

  const totalGuardadas = contarRespuestasValidas();
  const badgeText = t("bienvenida.badge", "For you");
  const headingText = t("bienvenida.titulo", "¡Bienvenida mi Princesa!");
  const parrafo1 = t("bienvenida.parrafo1", "");
  const parrafo2 = t("bienvenida.parrafo2", "");
  const btnText = t("bienvenida.botonEmpezar", ":3");
  const hayProductos = state.productos.length > 0;

  const parrafosHtml = [parrafo1, parrafo2]
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="margin:0 0 14px;line-height:1.6;color:var(--ink);">${formatearParrafo(p)}</p>`
    )
    .join("");

  const contadorHtml =
    totalGuardadas > 0
      ? `<p style="margin:0 0 18px;font-size:0.92rem;font-weight:600;color:var(--muted);">${escapeHtml(
          fmt(
            t("bienvenida.respuestasGuardadas", "Ya tienes {cantidad} respuesta(s) guardada(s)."),
            { cantidad: totalGuardadas }
          )
        )}</p>`
      : "";

  card.innerHTML = `
    <span class="badge">${escapeHtml(badgeText)}</span>
    <h2 style="margin:12px 0 10px;font-size:1.35rem;color:var(--ink);">${escapeHtml(headingText)}</h2>
    ${parrafosHtml}
    ${contadorHtml}
    <button type="button" id="btnEmpezar" class="primary" style="width:100%;" ${hayProductos ? "" : "disabled"}>${escapeHtml(btnText)}</button>
  `;

  if (!preservarEstado) {
    setStatus("");
  }

  const btnEmpezar = document.getElementById("btnEmpezar");
  if (btnEmpezar && hayProductos) {
    btnEmpezar.addEventListener("click", () => {
      state.pantalla = "tarjeta";
      state.indiceActual = 0;
      renderTarjeta(state.productos[state.indiceActual]);
    });
  }
}

function renderFinal() {
  state.pantalla = "final";
  actualizarProgreso();

  const card = document.getElementById("mainCard");
  if (!card) return;

  const badgeText = t("final.badge", "Listo mi amor");
  const tituloText = t("final.titulo", "¡Terminaste jeje!");
  const mensajeText = t(
    "final.mensaje",
    "Todas tus respuestas quedaron guardadas y han sido escuchadas. Porque a mí me importas tú."
  );
  const revisarText = t("botones.revisar", "Revisar respuestas");

  card.innerHTML = `
    <span class="badge">${escapeHtml(badgeText)}</span>
    <h2 style="margin:12px 0 10px;font-size:1.35rem;color:var(--ink);">${escapeHtml(tituloText)}</h2>
    <p style="margin:0 0 18px;line-height:1.6;color:var(--ink);">${formatearParrafo(mensajeText)}</p>
    <button type="button" id="btnRevisar" class="primary" style="width:100%;">${escapeHtml(revisarText)}</button>
  `;

  const btnRevisar = document.getElementById("btnRevisar");
  if (btnRevisar) {
    btnRevisar.addEventListener("click", () => {
      state.pantalla = "tarjeta";
      state.indiceActual = 0;
      renderTarjeta(state.productos[state.indiceActual]);
    });
  }
}

function renderTarjeta(prod, preservarEstado = false) {
  state.pantalla = "tarjeta";
  actualizarProgreso();

  const card = document.getElementById("mainCard");
  if (!card) return;

  if (!prod) {
    card.innerHTML = `<p style="margin:0;">${escapeHtml(t("estados.tablaVacia", "No hay registros en la tabla de productos."))}</p>`;
    return;
  }

  const previa = state.respuestasGuardadas[String(prod.id)] || {};
  const utilidadInicial = previa.utilidad ?? 5;
  const deseoInicial = previa.deseo ?? 5;
  const compatibilidadInicial = previa.compatibilidad ?? "";
  const similarInicial = previa.tiene_similar ?? "";
  const notaInicial = previa.nota ?? "";

  const formatoPuntaje = t("preguntas.formatoPuntaje", "{valor}/10");
  const categoriaTexto = prod.categoria || t("preguntas.categoriaPorDefecto", "General");
  const imgUrl = prod.imagen_url || "";

  const opsCompatibilidad = arr("opcionesCompatibilidad", [
    "Sí, encaja bien",
    "Tengo dudas",
    "No me sirve"
  ]);
  const opsSimilar = arr("opcionesSimilar", [
    "No tengo",
    "Me queda poco",
    "Ya tengo algo similar"
  ]);

  const htmlCompatibilidad = opsCompatibilidad
    .map((op) => {
      const activa = String(op) === String(compatibilidadInicial) ? " active" : "";
      return `<button type="button" class="opt-btn${activa}" data-grupo="compatibilidad" data-valor="${escapeAttr(op)}">${escapeHtml(op)}</button>`;
    })
    .join("");

  const htmlSimilar = opsSimilar
    .map((op) => {
      const activa = String(op) === String(similarInicial) ? " active" : "";
      return `<button type="button" class="opt-btn${activa}" data-grupo="similar" data-valor="${escapeAttr(op)}">${escapeHtml(op)}</button>`;
    })
    .join("");

  const esUltimo = state.indiceActual >= state.productos.length - 1;
  const textoSiguiente = esUltimo
    ? t("botones.terminar", "Guardar y terminar")
    : t("botones.siguiente", "Guardar y siguiente");

  const imgHtml = imgUrl
    ? `<div class="contenedor-imagen" style="margin:12px auto 16px;text-align:center;"><img src="${escapeAttr(imgUrl)}" alt="${escapeAttr(prod.nombre || "Producto")}" class="imagen-zoom" onerror="this.parentElement.style.display='none'" /></div>`
    : "";

  card.innerHTML = `
    <span class="badge">${escapeHtml(categoriaTexto)}</span>
    <h2 style="margin:10px 0 8px;font-size:1.3rem;color:var(--ink);">${escapeHtml(prod.nombre || "")}</h2>
    ${imgHtml}

    <div class="question">
      <div class="question-label">
        <span>1. ${escapeHtml(t("preguntas.utilidad", "¿Qué tanto te sirve?"))}</span>
        <span class="score-pill" id="utilidadValor">${escapeHtml(fmt(formatoPuntaje, { valor: utilidadInicial }))}</span>
      </div>
      <input type="range" id="utilidadRange" min="1" max="10" value="${escapeAttr(utilidadInicial)}" />
    </div>

    <div class="question">
      <div class="question-label">
        <span>2. ${escapeHtml(t("preguntas.deseo", "¿Qué tanto te gustaría?"))}</span>
        <span class="score-pill" id="deseoValor">${escapeHtml(fmt(formatoPuntaje, { valor: deseoInicial }))}</span>
      </div>
      <input type="range" id="deseoRange" min="1" max="10" value="${escapeAttr(deseoInicial)}" />
    </div>

    <div class="question">
      <div class="question-label">
        <span>3. ${escapeHtml(t("preguntas.compatibilidad", "¿Es compatible con tu rutina?"))}</span>
      </div>
      <div class="options">${htmlCompatibilidad}</div>
    </div>

    <div class="question">
      <div class="question-label">
        <span>4. ${escapeHtml(t("preguntas.similar", "¿Tienes algo similar en casa?"))}</span>
      </div>
      <div class="options">${htmlSimilar}</div>
    </div>

    <div class="question">
      <div class="question-label">
        <span>5. ${escapeHtml(t("preguntas.nota", "Nota extra"))}</span>
      </div>
      <textarea id="notaExtraInput" maxlength="500" placeholder="${escapeAttr(t("preguntas.placeholderNota", "Tono, textura, detalle o comentario opcional..."))}">${escapeHtml(notaInicial)}</textarea>
    </div>

    <div class="nav">
      <button type="button" class="secondary" id="btnAnterior" ${state.indiceActual === 0 ? "disabled" : ""}>
        ${escapeHtml(t("botones.anterior", "Anterior"))}
      </button>
      <button type="button" class="primary" id="btnSiguiente">
        ${escapeHtml(textoSiguiente)}
      </button>
    </div>
  `;

  if (!preservarEstado) {
    setStatus("");
  }

  const utilidadRange = document.getElementById("utilidadRange");
  const utilidadValor = document.getElementById("utilidadValor");
  if (utilidadRange && utilidadValor) {
    utilidadRange.addEventListener("input", () => {
      utilidadValor.textContent = fmt(formatoPuntaje, { valor: utilidadRange.value });
    });
  }

  const deseoRange = document.getElementById("deseoRange");
  const deseoValor = document.getElementById("deseoValor");
  if (deseoRange && deseoValor) {
    deseoRange.addEventListener("input", () => {
      deseoValor.textContent = fmt(formatoPuntaje, { valor: deseoRange.value });
    });
  }

  card.querySelectorAll(".opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const grupo = btn.dataset.grupo;
      card.querySelectorAll(`.opt-btn[data-grupo="${grupo}"]`).forEach((b) =>
        b.classList.remove("active")
      );
      btn.classList.add("active");
    });
  });

  const btnAnterior = document.getElementById("btnAnterior");
  const btnSiguiente = document.getElementById("btnSiguiente");

  if (btnAnterior) {
    btnAnterior.addEventListener("click", async () => {
      if (state.indiceActual <= 0) return;
      btnAnterior.disabled = true;
      if (btnSiguiente) btnSiguiente.disabled = true;
      try {
        await guardarRespuestaActual();
        state.indiceActual -= 1;
        renderTarjeta(state.productos[state.indiceActual], true);
      } catch (err) {
        console.error(err.message || err);
        setStatus("No se pudo guardar antes de retroceder. Revisa tu conexión.");
        btnAnterior.disabled = false;
        if (btnSiguiente) btnSiguiente.disabled = false;
      }
    });
  }

  if (btnSiguiente) {
    btnSiguiente.addEventListener("click", async () => {
      btnSiguiente.disabled = true;
      if (btnAnterior) btnAnterior.disabled = true;
      try {
        const guardado = await guardarRespuestaActual();
        if (!guardado) {
          btnSiguiente.disabled = false;
          if (btnAnterior) btnAnterior.disabled = state.indiceActual === 0;
          return;
        }

        if (state.indiceActual < state.productos.length - 1) {
          state.indiceActual += 1;
          renderTarjeta(state.productos[state.indiceActual], true);
        } else {
          renderFinal();
        }
      } catch (err) {
        console.error(err.message || err);
        setStatus("No se pudo guardar. Revisa tu conexión.");
        btnSiguiente.disabled = false;
        if (btnAnterior) btnAnterior.disabled = state.indiceActual === 0;
      }
    });
  }
}

// ==========================================
// 9. INICIALIZACIÓN
// ==========================================
async function init() {
  await cargarTextosJson();
  configurarMusica();
  configurarHoverPersonajes();
  setStatus(t("estados.cargando", "Conectando con sara.exe..."));
  renderBienvenida(true);

  try {
    await Promise.all([cargarProductos(), cargarRespuestasPrevias()]);
    renderBienvenida();
  } catch (err) {
    console.error(err.message || err);
    renderBienvenida(true);
    setStatus(
      t(
        "header.errorConexion",
        "Sara.exe no responde. Revisa tu conexión a internet y recarga la página."
      )
    );
  }
}

document.addEventListener("DOMContentLoaded", init);