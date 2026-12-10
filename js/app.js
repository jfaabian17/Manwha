// ==========================================
// 1. CONFIGURACIÓN
// ==========================================
const SUPABASE_URL = "https://ruetqfjscrsupixkfytk.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_DaI-wwbfSjbUTuJl6h-BTQ_P_Hh1Ef7";
const TABLA_PRODUCTOS = "productos_publicos"; // Usa "productos_publicos" para no exponer precio ni tienda
const TABLA_RESPUESTAS = "calificaciones";
const RUTA_JSON_TEXTOS = "./text/Manwhatxt.json";

let textosJson = {};
let productos = [];
let indiceActual = 0;
let respuestasGuardadas = {};
let modoInicio = true;
let modoFinal = false;

// ==========================================
// 2. UTILIDADES DE TEXTO Y PLANTILLAS
// ==========================================
function t(ruta, fallback = "") {
  const partes = ruta.split(".");
  let actual = textosJson;
  for (const parte of partes) {
    if (actual && Object.prototype.hasOwnProperty.call(actual, parte)) {
      actual = actual[parte];
    } else {
      return fallback;
    }
  }
  return typeof actual === "string" || typeof actual === "number"
    ? String(actual)
    : fallback;
}

function arr(ruta, fallback = []) {
  const partes = ruta.split(".");
  let actual = textosJson;
  for (const parte of partes) {
    if (actual && Object.prototype.hasOwnProperty.call(actual, parte)) {
      actual = actual[parte];
    } else {
      return fallback;
    }
  }
  return Array.isArray(actual) ? actual : fallback;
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
  if (!statusEl) return;
  statusEl.textContent = mensaje || "";
  statusEl.classList.toggle("ok", Boolean(esOk));
}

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

// ==========================================
// 3. CARGA DE TEXTOS DESDE Manwhatxt.json
// ==========================================
async function cargarTextosJson() {
  try {
    const resp = await fetch(RUTA_JSON_TEXTOS, { cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    textosJson = await resp.json();
  } catch (err) {
    console.warn("No se pudo cargar Manwhatxt.json, usando respaldos:", err);
    textosJson = {};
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
// 4. HOVER EN PERSONAJES (CAPA 90% + TEXTO)
// ==========================================
function configurarHoverPersonajes() {
  const overlay = document.getElementById("overlayPersonaje");
  const textoBox = document.getElementById("textoPersonajeCentro");
  const izq = document.querySelector(".personaje-izq");
  const der = document.querySelector(".personaje-der");

  if (!overlay || !textoBox) return;

  function mostrar(mensaje) {
    if (!mensaje) return;
    textoBox.innerHTML = formatearParrafo(mensaje);
    overlay.classList.add("activo");
    textoBox.classList.add("activo");
  }

  function ocultar() {
    overlay.classList.remove("activo");
    textoBox.classList.remove("activo");
  }

  if (izq) {
    izq.addEventListener("mouseenter", () => {
      mostrar(
        t("personajes.jinx", "¡No toques los explosivos! Aunque si es para ella, se perdona.")
      );
    });
    izq.addEventListener("mouseleave", ocultar);
  }

  if (der) {
    der.addEventListener("mouseenter", () => {
      mostrar(
        t("personajes.isha", "Isha está cuidando todo por aquí... ¿qué te parece este detalle?")
      );
    });
    der.addEventListener("mouseleave", ocultar);
  }
}

// ==========================================
// 5. REPRODUCTOR Y BOTÓN DE MÚSICA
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
  btn.textContent = visibleInicial ? textoOcultar : textoMostrar;

  btn.addEventListener("click", () => {
    const estaOculto = embedBox.style.display === "none";
    embedBox.style.display = estaOculto ? "block" : "none";
    btn.textContent = estaOculto ? textoOcultar : textoMostrar;
  });
}

// ==========================================
// 6. SUPABASE REST (LECTURA Y UPSERT)
// ==========================================
function supabaseHeaders() {
  const headers = {
    apikey: SUPABASE_ANON_KEY,
    "Content-Type": "application/json"
  };
  if (!String(SUPABASE_ANON_KEY).startsWith("sb_publishable_")) {
    headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
  }
  return headers;
}

async function cargarProductos() {
  if (!supabaseConfigurado()) return;
  const url = `${baseSupabaseUrl()}/rest/v1/${encodeURIComponent(TABLA_PRODUCTOS)}?select=*&order=id.asc`;
  const resp = await fetch(url, { headers: supabaseHeaders() });
  if (!resp.ok) {
    const detalle = await resp.text();
    throw new Error(
      fmt(t("estados.errorCargarProductos", "{error}"), {
        error: `${resp.status} ${detalle}`
      })
    );
  }
  const data = await resp.json();
  productos = Array.isArray(data) ? data : [];
}

async function cargarRespuestasPrevias() {
  if (!supabaseConfigurado()) return;
  const url = `${baseSupabaseUrl()}/rest/v1/${encodeURIComponent(TABLA_RESPUESTAS)}?select=*`;
  const resp = await fetch(url, { headers: supabaseHeaders() });
  if (!resp.ok) return;
  const data = await resp.json();
  if (!Array.isArray(data)) return;

  respuestasGuardadas = {};
  for (const fila of data) {
    if (fila.producto_id !== undefined && fila.producto_id !== null) {
      respuestasGuardadas[String(fila.producto_id)] = fila;
    }
  }
}

async function guardarRespuestaActual() {
  const prod = productos[indiceActual];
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
    respuestasGuardadas[String(prod.id)] = payload;
    setStatus(t("estados.guardadoOk", "Guardado mi amor ✓"), true);
    return true;
  }

  setStatus(t("estados.guardando", "Guardando sara.exe..."));

  // UPSERT usando on_conflict=producto_id para respetar la restricción UNIQUE
  const url = `${baseSupabaseUrl()}/rest/v1/${encodeURIComponent(TABLA_RESPUESTAS)}?on_conflict=producto_id`;
  const resp = await fetch(url, {
    method: "POST",
    headers: {
      ...supabaseHeaders(),
      Prefer: "resolution=merge-duplicates,return=representation"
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

  respuestasGuardadas[String(prod.id)] = payload;
  setStatus(t("estados.guardadoOk", "Guardado mi amor ✓"), true);
  return true;
}

// ==========================================
// 7. RENDERIZADO DE PANTALLAS Y TARJETAS
// ==========================================
function actualizarProgreso() {
  const progEl = document.getElementById("progresoText");
  if (!progEl) return;

  if (modoFinal) {
    progEl.textContent = t("header.completado", "Completado, mi amor");
    return;
  }

  if (!productos.length) {
    progEl.textContent = t("header.sinProductos", "0 productos");
    return;
  }

  if (modoInicio) {
    progEl.textContent = fmt(
      t("header.productosListos", "{total} productos listos, mi amor"),
      { total: productos.length }
    );
  } else {
    progEl.textContent = fmt(
      t("header.progresoProducto", "Producto {actual} de {total}, mi amor"),
      { actual: indiceActual + 1, total: productos.length }
    );
  }
}

function renderBienvenida() {
  modoInicio = true;
  modoFinal = false;
  actualizarProgreso();

  const card = document.getElementById("mainCard");
  if (!card) return;

  const totalGuardadas = Object.keys(respuestasGuardadas).length;
  const badgeText = t("bienvenida.badge", "For you");
  const headingText = t("bienvenida.titulo", "¡Bienvenida mi Princesa!");
  const parrafo1 = t("bienvenida.parrafo1", "");
  const parrafo2 = t("bienvenida.parrafo2", "");
  const resumenGuardadas = fmt(
    t("bienvenida.respuestasGuardadas", "Ya tienes {cantidad} respuesta(s) guardada(s)."),
    { cantidad: totalGuardadas }
  );
  const btnText = t("bienvenida.botonEmpezar", ":3");

  const parrafosHtml = [parrafo1, parrafo2]
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="margin:0 0 14px;line-height:1.6;color:var(--ink);">${formatearParrafo(p)}</p>`
    )
    .join("");

  card.innerHTML = `
    <span class="badge">${escapeHtml(badgeText)}</span>
    <h2 style="margin:12px 0 10px;font-size:1.35rem;color:var(--ink);">${escapeHtml(headingText)}</h2>
    ${parrafosHtml}
    <p style="margin:0 0 18px;font-size:0.92rem;font-weight:600;color:var(--muted);">${escapeHtml(resumenGuardadas)}</p>
    <button type="button" id="btnEmpezar" class="primary" style="width:100%;">${escapeHtml(btnText)}</button>
  `;

  const btnEmpezar = document.getElementById("btnEmpezar");
  if (btnEmpezar) {
    btnEmpezar.addEventListener("click", () => {
      modoInicio = false;
      modoFinal = false;
      indiceActual = 0;
      renderTarjeta(productos[indiceActual]);
    });
  }
}

function renderFinal() {
  modoInicio = false;
  modoFinal = true;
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
      modoFinal = false;
      indiceActual = 0;
      renderTarjeta(productos[indiceActual]);
    });
  }
}

function renderTarjeta(prod) {
  modoInicio = false;
  modoFinal = false;
  actualizarProgreso();

  const card = document.getElementById("mainCard");
  if (!card) return;

  if (!prod) {
    card.innerHTML = `<p style="margin:0;">${escapeHtml(t("estados.tablaVacia", "No hay registros en la tabla de productos."))}</p>`;
    return;
  }

  const previa = respuestasGuardadas[String(prod.id)] || {};
  const utilidadInicial = previa.utilidad ?? 5;
  const deseoInicial = previa.deseo ?? 5;
  const compatibilidadInicial = previa.compatibilidad ?? "";
  const similarInicial = previa.tiene_similar ?? "";
  const notaInicial = previa.nota ?? "";

  const formatoPuntaje = t("preguntas.formatoPuntaje", "{valor}/10");
  const categoriaTexto = prod.categoria || t("preguntas.categoriaPorDefecto", "Skincare");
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

  const esUltimo = indiceActual >= productos.length - 1;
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
      <input type="range" id="utilidadRange" min="1" max="10" value="${escapeAttr(utilidadInicial)}" style="width:100%;height:8px;border-radius:999px;accent-color:#38bdf8;cursor:pointer;" />
    </div>

    <div class="question">
      <div class="question-label">
        <span>2. ${escapeHtml(t("preguntas.deseo", "¿Qué tanto te gustaría?"))}</span>
        <span class="score-pill" id="deseoValor">${escapeHtml(fmt(formatoPuntaje, { valor: deseoInicial }))}</span>
      </div>
      <input type="range" id="deseoRange" min="1" max="10" value="${escapeAttr(deseoInicial)}" style="width:100%;height:8px;border-radius:999px;accent-color:#38bdf8;cursor:pointer;" />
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
      <textarea id="notaExtraInput" placeholder="${escapeAttr(t("preguntas.placeholderNota", "Tono, textura, detalle o comentario opcional..."))}">${escapeHtml(notaInicial)}</textarea>
    </div>

    <div class="nav">
      <button type="button" class="secondary" id="btnAnterior" ${indiceActual === 0 ? "disabled" : ""}>
        ${escapeHtml(t("botones.anterior", "Anterior"))}
      </button>
      <button type="button" class="primary" id="btnSiguiente">
        ${escapeHtml(textoSiguiente)}
      </button>
    </div>
  `;

  setStatus("");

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
  if (btnAnterior) {
    btnAnterior.addEventListener("click", () => {
      if (indiceActual > 0) {
        indiceActual -= 1;
        renderTarjeta(productos[indiceActual]);
      }
    });
  }

  const btnSiguiente = document.getElementById("btnSiguiente");
  if (btnSiguiente) {
    btnSiguiente.addEventListener("click", async () => {
      btnSiguiente.disabled = true;
      const guardado = await guardarRespuestaActual();
      if (!guardado) {
        btnSiguiente.disabled = false;
        return;
      }

      if (indiceActual < productos.length - 1) {
        indiceActual += 1;
        renderTarjeta(productos[indiceActual]);
      } else {
        renderFinal();
      }
    });
  }
}

// ==========================================
// 8. INICIALIZACIÓN
// ==========================================
async function init() {
  await cargarTextosJson();
  configurarMusica();
  configurarHoverPersonajes();
  setStatus(t("header.preparando", "Conectando con sara.exe..."));
  renderBienvenida();

  try {
    setStatus(t("estados.cargando", "Conectando con sara.exe..."));
    await Promise.all([cargarProductos(), cargarRespuestasPrevias()]);
    renderBienvenida();
    setStatus("");
  } catch (err) {
    console.error(err);
    setStatus(
      t(
        "header.errorConexion",
        "Sara.exe no responde. Revisa tu conexión a internet y recarga la página."
      )
    );
  }
}

document.addEventListener("DOMContentLoaded", init);