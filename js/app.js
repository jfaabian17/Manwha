const SUPABASE_URL = "https://ruetqfjscrsupixkfytk.supabase.co";
const SUPABASE_KEY = "sb_publishable_DaI-wwbfSjbUTuJl6h-BTQ_P_Hh1Ef7";
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const SPOTIFY_PLAYLIST_URL = "https://open.spotify.com/playlist/3CjUcImhqtixRWPey4GAyR?si=tb27WAdlTBGX6ocku4bJjQ";
const TEXT_JSON_URL = "./text/Manwhatxt.json";

let txt = {};
let productos = [];
let calificacionesMap = {};
let idx = 0;
let musicHidden = false;

let formState = {
  utilidad: 5,
  deseo: 5,
  compatibilidad: "",
  tiene_similar: "",
  nota: ""
};

function t(path, vars = {}) {
  const value = path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), txt);
  if (typeof value !== "string") return "";
  return value.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}

function formatScore(val) {
  return t("preguntas.formatoPuntaje", { valor: val });
}

async function cargarTextosJson() {
  const resp = await fetch(TEXT_JSON_URL, { cache: "no-store" });
  if (!resp.ok) {
    throw new Error(`HTTP ${resp.status}`);
  }
  txt = await resp.json();

  document.getElementById("docTitle").textContent = t("meta.tituloPestana");
  document.getElementById("tituloApp").textContent = t("header.tituloApp");
  document.getElementById("progresoText").textContent = t("header.preparando");
  document.getElementById("subtituloMusica").textContent = `🎵 ${t("musica.subtitulo")}`;
  actualizarTextoBotonMusica();
  document.getElementById("mainCard").innerHTML = `<div class="status">${escapeHtml(t("estados.cargando"))}</div>`;
}

function actualizarTextoBotonMusica() {
  const btnToggle = document.getElementById("btnToggleMusic");
  btnToggle.textContent = musicHidden ? t("musica.mostrar") : t("musica.ocultar");
}

function configurarSpotify() {
  const wrap = document.getElementById("musicEmbedWrap");
  const box = document.getElementById("musicBox");
  const btnToggle = document.getElementById("btnToggleMusic");

  const embedUrl = convertirAEmbedSpotify(SPOTIFY_PLAYLIST_URL);
  if (!embedUrl) {
    box.style.display = "none";
    return;
  }

  wrap.innerHTML = `
    <iframe
      src="${escapeAttr(embedUrl)}"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
      title="${escapeAttr(t("musica.tituloIframe"))}"
    ></iframe>
  `;

  btnToggle.addEventListener("click", () => {
    musicHidden = !musicHidden;
    wrap.style.display = musicHidden ? "none" : "block";
    actualizarTextoBotonMusica();
  });
}

function convertirAEmbedSpotify(url) {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    const parts = parsed.pathname.split("/").filter(Boolean);
    const tiposValidos = ["playlist", "album", "track", "episode", "show"];
    const idxTipo = parts.findIndex((p) => tiposValidos.includes(p));
    if (idxTipo !== -1 && parts[idxTipo + 1]) {
      const tipo = parts[idxTipo];
      const id = parts[idxTipo + 1].split("?")[0];
      return `https://open.spotify.com/embed/${tipo}/${id}?utm_source=generator`;
    }
    return null;
  } catch {
    return null;
  }
}

async function init() {
  try {
    await cargarTextosJson();
  } catch (err) {
    document.body.innerHTML = `<p style="padding:24px;font-family:sans-serif;">${escapeHtml(TEXT_JSON_URL)}: ${escapeHtml(err.message)}</p>`;
    return;
  }

  configurarSpotify();
  const card = document.getElementById("mainCard");

  const { data: prodData, error: prodError } = await sb
    .from("productos_publicos")
    .select("id, nombre, categoria, imagen_url")
    .order("id");

  if (prodError) {
    document.getElementById("progresoText").textContent = t("header.errorConexion");
    card.innerHTML = `<div class="status">${escapeHtml(t("estados.errorCargarProductos", { error: prodError.message }))}</div>`;
    return;
  }

  productos = prodData || [];
  if (productos.length === 0) {
    document.getElementById("progresoText").textContent = t("header.sinProductos");
    card.innerHTML = `<div class="status">${escapeHtml(t("estados.tablaVacia"))}</div>`;
    return;
  }

  const { data: calData, error: calError } = await sb
    .from("calificaciones")
    .select("*");

  if (!calError && calData) {
    for (const row of calData) {
      calificacionesMap[row.producto_id] = row;
    }
  }

  mostrarBienvenida();
}

function mostrarBienvenida() {
  const card = document.getElementById("mainCard");
  const respondidos = Object.keys(calificacionesMap).length;
  document.getElementById("progresoText").textContent = t("header.productosListos", { total: productos.length });

  const extraGuardadas = respondidos > 0
    ? `<br><strong style="color:var(--ink);">${escapeHtml(t("bienvenida.respuestasGuardadas", { cantidad: respondidos }))}</strong>`
    : "";

  card.innerHTML = `
    <span class="badge">${escapeHtml(t("bienvenida.badge"))}</span>
    <h2 style="margin:12px 0 10px;">${escapeHtml(t("bienvenida.titulo"))}</h2>
    <p style="color:var(--muted);line-height:1.5;">${escapeHtml(t("bienvenida.parrafo1"))}</p>
    <p style="color:var(--muted);line-height:1.5;">
      ${escapeHtml(t("bienvenida.parrafo2"))}
      ${extraGuardadas}
    </p>
    <div class="nav">
      <button type="button" class="primary" id="btnEmpezar">${escapeHtml(t("bienvenida.botonEmpezar"))}</button>
    </div>
  `;

  document.getElementById("btnEmpezar").addEventListener("click", () => {
    cargarProducto(0);
  });
}

function cargarProducto(nuevoIdx) {
  idx = nuevoIdx;
  const prod = productos[idx];
  const prev = calificacionesMap[prod.id];
  const opsCompat = txt.opcionesCompatibilidad || [];
  const opsSimilar = txt.opcionesSimilar || [];

  formState = {
    utilidad: prev?.utilidad ?? 5,
    deseo: prev?.deseo ?? 5,
    compatibilidad: prev?.compatibilidad ?? (opsCompat[0] || ""),
    tiene_similar: prev?.tiene_similar ?? (opsSimilar[0] || ""),
    nota: prev?.nota ?? ""
  };

  document.getElementById("progresoText").textContent = t("header.progresoProducto", {
    actual: idx + 1,
    total: productos.length
  });
  renderTarjeta(prod);
}

function renderTarjeta(prod) {
  const card = document.getElementById("mainCard");
  const opsCompat = txt.opcionesCompatibilidad || [];
  const opsSimilar = txt.opcionesSimilar || [];
  const categoriaTexto = prod.categoria || t("preguntas.categoriaPorDefecto");

  const imgHtml = prod.imagen_url
    ? `<img src="${escapeAttr(prod.imagen_url)}" alt="${escapeAttr(prod.nombre)}" style="max-width:100%;max-height:210px;display:block;margin-bottom:16px;border-radius:14px;border:1px solid var(--blue-border);" onerror="this.style.display='none'" />`
    : "";

  const textoBotonNext = idx === productos.length - 1 ? t("botones.terminar") : t("botones.siguiente");

  card.innerHTML = `
    <span class="badge">${escapeHtml(categoriaTexto)}</span>
    <h2 style="margin:10px 0 14px;">${escapeHtml(prod.nombre)}</h2>
    ${imgHtml}

    <div class="question">
      <div class="question-label">
        <span>1. ${escapeHtml(t("preguntas.utilidad"))}</span>
        <span class="score-pill" id="valUtilidad">${escapeHtml(formatScore(formState.utilidad))}</span>
      </div>
      <input type="range" id="rangeUtilidad" min="1" max="10" value="${formState.utilidad}" />
    </div>

    <div class="question">
      <div class="question-label">
        <span>2. ${escapeHtml(t("preguntas.deseo"))}</span>
        <span class="score-pill" id="valDeseo">${escapeHtml(formatScore(formState.deseo))}</span>
      </div>
      <input type="range" id="rangeDeseo" min="1" max="10" value="${formState.deseo}" />
    </div>

    <div class="question">
      <div class="question-label"><span>3. ${escapeHtml(t("preguntas.compatibilidad"))}</span></div>
      <div class="options" id="optsCompat">
        ${opsCompat.map((op) => `
          <button type="button" class="opt-btn ${formState.compatibilidad === op ? "active" : ""}" data-val="${escapeAttr(op)}">${escapeHtml(op)}</button>
        `).join("")}
      </div>
    </div>

    <div class="question">
      <div class="question-label"><span>4. ${escapeHtml(t("preguntas.similar"))}</span></div>
      <div class="options" id="optsSimilar">
        ${opsSimilar.map((op) => `
          <button type="button" class="opt-btn ${formState.tiene_similar === op ? "active" : ""}" data-val="${escapeAttr(op)}">${escapeHtml(op)}</button>
        `).join("")}
      </div>
    </div>

    <div class="question">
      <div class="question-label"><span>5. ${escapeHtml(t("preguntas.nota"))}</span></div>
      <textarea id="txtNota" placeholder="${escapeAttr(t("preguntas.placeholderNota"))}">${escapeHtml(formState.nota)}</textarea>
    </div>

    <div class="nav">
      <button type="button" class="secondary" id="btnPrev" ${idx === 0 ? "disabled" : ""}>${escapeHtml(t("botones.anterior"))}</button>
      <button type="button" class="primary" id="btnNext">${escapeHtml(textoBotonNext)}</button>
    </div>
    <div class="status" id="statusMsg"></div>
  `;

  document.getElementById("rangeUtilidad").addEventListener("input", (e) => {
    formState.utilidad = Number(e.target.value);
    document.getElementById("valUtilidad").textContent = formatScore(formState.utilidad);
  });

  document.getElementById("rangeDeseo").addEventListener("input", (e) => {
    formState.deseo = Number(e.target.value);
    document.getElementById("valDeseo").textContent = formatScore(formState.deseo);
  });

  bindOptionGroup("optsCompat", (val) => { formState.compatibilidad = val; });
  bindOptionGroup("optsSimilar", (val) => { formState.tiene_similar = val; });

  document.getElementById("txtNota").addEventListener("input", (e) => {
    formState.nota = e.target.value;
  });

  document.getElementById("btnPrev").addEventListener("click", async () => {
    await guardarActual(prod.id);
    cargarProducto(idx - 1);
  });

  document.getElementById("btnNext").addEventListener("click", async () => {
    const btn = document.getElementById("btnNext");
    btn.disabled = true;
    const ok = await guardarActual(prod.id);
    btn.disabled = false;
    if (!ok) return;

    if (idx < productos.length - 1) {
      cargarProducto(idx + 1);
    } else {
      document.getElementById("progresoText").textContent = t("header.completado");
      card.innerHTML = `
        <span class="badge">${escapeHtml(t("final.badge"))}</span>
        <h2 style="margin:12px 0 8px;">${escapeHtml(t("final.titulo"))}</h2>
        <p style="color:var(--muted);">${escapeHtml(t("final.mensaje"))}</p>
        <div class="nav">
          <button type="button" class="secondary" id="btnRevisar">${escapeHtml(t("botones.revisar"))}</button>
        </div>
      `;
      document.getElementById("btnRevisar").addEventListener("click", () => cargarProducto(0));
    }
  });
}

function bindOptionGroup(containerId, onSelect) {
  const container = document.getElementById(containerId);
  container.querySelectorAll(".opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".opt-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      onSelect(btn.dataset.val);
    });
  });
}

async function guardarActual(productoId) {
  const statusEl = document.getElementById("statusMsg");
  if (statusEl) {
    statusEl.className = "status";
    statusEl.textContent = t("estados.guardando");
  }

  const payload = {
    producto_id: productoId,
    utilidad: formState.utilidad,
    deseo: formState.deseo,
    compatibilidad: formState.compatibilidad,
    tiene_similar: formState.tiene_similar,
    nota: formState.nota.trim() || null,
    actualizado_en: new Date().toISOString()
  };

  const { data, error } = await sb
    .from("calificaciones")
    .upsert(payload, { onConflict: "producto_id" })
    .select()
    .single();

  if (error) {
    if (statusEl) {
      statusEl.className = "status";
      statusEl.textContent = t("estados.errorGuardar", { error: error.message });
    }
    return false;
  }

  calificacionesMap[productoId] = data;
  if (statusEl) {
    statusEl.className = "status ok";
    statusEl.textContent = t("estados.guardadoOk");
  }
  return true;
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

init();