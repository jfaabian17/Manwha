// ==========================================
// 1. CONFIGURACIÓN GENERAL Y MAPA DE SUPABASE
// ==========================================
const CONFIG = {
  supabaseUrl: "https://ruetqfjscrsupixkfytk.supabase.co",
  supabaseKey: "sb_publishable_DaI-wwbfSjbUTuJl6h-BTQ_P_Hh1Ef7",
  spotifyUrlFallback: "https://open.spotify.com/embed/playlist/3CjUcImhqtixRWPey4GAyR?utm_source=generator&theme=0"
};

// EDITAR AQUÍ SI CAMBIARON LOS NOMBRES DE TABLAS O COLUMNAS EN SUPABASE
const DB = {
  tablaProductos: "productos_publicos",
  colsProductos: {
    id: "id",
    nombre: "nombre",
    imagen: "imagen",
    descripcion: "descripcion"
  },
  tablaRespuestas: "calificaciones",
  colsRespuestas: {
    productoId: "producto_id",
    utilidad: "utilidad",
    deseo: "deseo",
    compatibilidad: "compatibilidad",
    similar: "tiene_similar",
    nota: "nota",
    actualizadoEn: "actualizado_en" // Si no existe esta columna en tu tabla, déjalo en ""
  }
};

// ==========================================
// 2. TODOS LOS TEXTOS DE LA WEB
// ==========================================
const TEXTOS = {
  meta: {
    tituloPestana: "Para mi princesa :3"
  },
  header: {
    tituloApp: "El regalo de mi princesa",
    sinProductos: "0 productos",
    productosListos: "{total} productos listos, mi amor",
    progresoProducto: "Producto {actual} de {total}, mi amor",
    completado: "Completado, mi amor"
  },
  hub: {
    headerPill: "Menú principal :3",
    badge: "Home",
    titulo: "Elige a dónde ir, mi princesa",
    descripcion: "Aquí iré agregando tus sorpresas y secciones especiales. Puedes entrar a cualquiera cuando quieras.",
    volver: "← Volver al inicio",
    sub1Titulo: "✨ Línea de Skin Care",
    sub1Desc: "Califica tus productos favoritos y cuéntame cuáles te sirven más.",
    sub2Titulo: "💌 Ábrelo cuando lo necesites",
    sub2Desc: "Frases y recordatorios para cuando tengas un día pesado o necesites ánimo.",
    sub2Badge: "Para ti :3",
    sub3Titulo: "🌙 Sub 3",
    sub3Desc: "Espacio reservado para la tercera sorpresa.",
    sub3Badge: "Próximamente"
  },
  sub2: {
    badge: "Refugio :3",
    titulo: "Ábrelo cuando lo necesites",
    intro: "No importa qué tan pesado esté el día, princesa: aquí siempre tienes un espacio para respirar y recordar lo increíble que eres.",
    labelAnimos: "¿Qué necesitas hoy?",
    botonOtra: "Dame otra frase ✨",
    animos: [
      {
        id: "pesado",
        boton: "🌧️ Tuve un día pesado",
        etiqueta: "Para un día pesado",
        frases: [
          "Respira hondo, mi amor. No tienes que resolver toda la semana hoy; con que hayas llegado hasta aquí después de un día difícil ya hiciste muchísimo.",
          "Los días malos no borran todo lo que avanzas, princesa. Descansa, suelta lo que no está en tus manos y mañana volvemos a intentarlo con calma.",
          "Si hoy sientes que no diste el 100%, está bien. Dar el 30% cuando estás agotada sigue contando como valentía."
        ],
        pd: "Aquí estoy para escucharte siempre que quieras desahogarte."
      },
      {
        id: "dudas",
        boton: "🌪️ Dudo de mí misma",
        etiqueta: "Cuando dudes de ti",
        frases: [
          "Ojalá pudieras verte un segundo como yo te veo, princesa: eres mucho más capaz, inteligente y fuerte de lo que tu mente te deja creer cuando estás cansada.",
          "No subestimes todo lo que has superado antes, mi amor. Ya has salido de momentos que parecían imposibles y esta vez no va a ser la excepción.",
          "Equivocarte o sentir miedo no te quita valor; significa que te estás atreviendo a intentar cosas grandes."
        ],
        pd: "Confío en ti incluso en los días en que a ti te cuesta hacerlo."
      },
      {
        id: "respiro",
        boton: "🌿 Necesito un respiro",
        etiqueta: "Pausa necesaria",
        frases: [
          "Haz una pausa, toma agua, relaja los hombros y date permiso de no hacer nada un rato, mi amor. El mundo puede esperar unos minutos.",
          "Descansar no es perder el tiempo, princesa; es recargar energía para seguir brillando sin apagarte en el intento.",
          "No te exijas ser perfecta todo el tiempo. Hoy concéntrate solo en estar tranquila y cuidarte."
        ],
        pd: "Tómate tu tiempo, no hay prisa."
      },
      {
        id: "valiosa",
        boton: "✨ Recuérdame lo que valgo",
        etiqueta: "Recordatorio importante",
        frases: [
          "Nunca olvides la clase de persona tan bonita que eres por dentro y por fuera, princesa. Tener tu amistad es de las mejores suertes que existen.",
          "Tu forma de ser, tu risa y cómo te importan los demás hacen una diferencia enorme, mi amor, aunque a veces no lo notes.",
          "Mereces cosas bonitas, gente que te valore de verdad y días llenos de calma. Nunca te conformes con menos."
        ],
        pd: "Pase lo que pase, siempre vas a contar conmigo."
      }
    ],
    frasesExtra: [
      "Aunque hoy todo parezca ir lento, estás construyendo cosas buenas paso a paso, princesa.",
      "No cargues sola con todo, mi amor. Siempre puedes escribirme y contarme qué pasa.",
      "Eres de las personas más auténticas y especiales que conozco; nunca cambies tu esencia por encajar.",
      "Después de cada tormenta siempre vuelve a salir el sol, y tú tienes fuerza de sobra para ver el cielo despejado."
    ],
    pdExtra: "Un recordatorio rápido de que te aprecio muchísimo :3"
  },
  sub3: {
    badge: "Sub 3",
    titulo: "Subpágina 3",
    mensaje: "Aquí irá el contenido de tu tercera sección. Lista para llenarla con lo que se te ocurra."
  },
  musica: {
    subtitulo: ":3",
    ocultar: "ShuShu",
    mostrar: "I love You",
    tituloIframe: "Playlist para ti mi princesa",
    spotifyUrl: CONFIG.spotifyUrlFallback
  },
  estados: {
    cargando: "Conectando con sara.exe...",
    guardando: "Guardando sara.exe...",
    guardadoOk: "Guardado mi amor ✓",
    tablaVacia: "No hay productos en la tabla de Supabase."
  },
  bienvenida: {
    badge: "For you",
    titulo: "¡Bienvenida mi Princesa!",
    parrafo1: "Hola, tal vez yo no sea el mejor decorando o escribiendo, pero sé escucharte y hacerte sentir especial. Porque si este regalo no va a ser una sorpresa, lo haré tu mejor experiencia: una donde veas cuánto te aprecio, cuánto me importas y cómo, aunque no lo parezca, sí te pongo atención. Porque el que quiere puede, y aunque yo nunca podría darte un bonito detalle como los demás, yo quiero darte algo único que te recuerde a mí toda la vida, y eso es más que suficiente. Porque mis regalos no los podrá copiar nadie, princesa.",
    parrafo2: "Tus respuestas se guardan al avanzar y puedes cerrar y volver cuando quieras, mi amor.",
    respuestasGuardadas: "Ya tienes {cantidad} respuesta(s) guardada(s).",
    botonEmpezar: ":3",
    botonContinuar: "Continuar donde quedaste"
  },
  preguntas: {
    categoriaPorDefecto: "General",
    utilidad: "¿Qué tanto te sirve?",
    deseo: "¿Qué tanto te gustaría?",
    compatibilidad: "¿Es compatible con tu rutina?",
    similar: "¿Tienes algo similar en casa?",
    nota: "Nota extra",
    placeholderNota: "Tono, textura, detalle o comentario opcional...",
    formatoPuntaje: "{valor}/10"
  },
  opcionesCompatibilidad: [
    "Sí, encaja bien",
    "Tengo dudas",
    "No me sirve"
  ],
  opcionesSimilar: [
    "No tengo",
    "Me queda poco",
    "Ya tengo algo similar"
  ],
  botones: {
    anterior: "Anterior",
    siguiente: "Guardar y siguiente",
    terminar: "Guardar y terminar",
    saltar: "No me interesa / Saltar",
    revisar: "Revisar respuestas"
  },
  final: {
    badge: "Listo mi amor",
    titulo: "¡Terminaste jeje!",
    mensaje: "Todas tus respuestas quedaron guardadas y han sido escuchadas. Porque a mí me importas tú."
  },
personajes: {
    eren: "Porque nací en este mundo.",
    armin: "Agua en llamas, tierras de hielo, campos de arena... El que vea esas cosas será la persona más libre del mundo.",
    jinx: "Pensé que tal vez podrías quererme como antes. Aunque soy... diferente.",
    isha: ":3",
    meliodas: "No importa qué mentiras digas, no puedes engañar a tu propio corazón.",
    ban: "Algún día, definitivamente te haré mía."
  }
};

const state = {
  productos: [],
  respuestas: {},
  indice: 0,
  pantalla: "hub", // "hub" | "inicio" | "tarjeta" | "final" | "sub2" | "sub3"
  sub2AnimoId: "pesado",
  sub2FraseActual: ""
};

// ==========================================
// 3. UTILIDADES
// ==========================================
function t(ruta, fallback = "") {
  const val = ruta
    .split(".")
    .reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), TEXTOS);
  return typeof val === "string" || typeof val === "number" ? String(val) : fallback;
}

function arr(ruta) {
  const val = ruta
    .split(".")
    .reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), TEXTOS);
  return Array.isArray(val) ? val : [];
}

function fmt(texto, vars = {}) {
  return String(texto).replace(/\{(\w+)\}/g, (_, k) =>
    vars[k] !== undefined ? String(vars[k]) : `{${k}}`
  );
}

function esc(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function parrafoHtml(texto) {
  return esc(texto).replace(/\n/g, "<br>");
}

function setStatus(mensaje, tipo = "") {
  const el = document.getElementById("statusText");
  if (!el) return;
  el.textContent = mensaje || "";
  el.className = "status" + (tipo ? ` ${tipo}` : "");
}

function subirAlTope() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function contarRespuestasValidas() {
  const ids = new Set(state.productos.map((p) => String(p.id)));
  return Object.keys(state.respuestas).filter((id) => ids.has(id)).length;
}

function detectarCategoria(nombre) {
  const n = String(nombre || "").toLowerCase();
  if (n.includes("shampoo")) return "Shampoo";
  if (n.includes("acondicionador")) return "Acondicionador";
  if (n.includes("mascarilla")) return "Mascarilla";
  if (n.includes("tratamiento")) return "Tratamiento";
  return t("preguntas.categoriaPorDefecto", "General");
}

function descripcionHtml(texto) {
  const limpio = String(texto || "").trim();
  if (!limpio) return "";
  const match = limpio.match(/^(.*?)\s*(Ideal para:?)\s*(.*)$/is);
  if (!match) return `<p class="desc-cuerpo">${parrafoHtml(limpio)}</p>`;
  const cuerpo = match[1].trim();
  const ideal = match[3].trim();
  return `
    ${cuerpo ? `<p class="desc-cuerpo">${parrafoHtml(cuerpo)}</p>` : ""}
    ${ideal ? `<div class="desc-ideal"><strong>Ideal para:</strong> ${parrafoHtml(ideal)}</div>` : ""}
  `;
}

// ==========================================
// 4. ESCENAS (FONDO Y PERSONAJES POR SECCIÓN)
// ==========================================
function aplicarEscena(escena) {
  const izq = document.getElementById("personajeIzq");
  const der = document.getElementById("personajeDer");

  document.body.classList.remove("modo-hub", "modo-sub1", "modo-sub2");

  if (escena === "sub1") {
    document.body.classList.add("modo-sub1");
    if (izq) {
      izq.src = "./img/jinxsub1.png";
      izq.alt = "Jinx";
      izq.dataset.textoRuta = "personajes.jinx";
    }
    if (der) {
      der.src = "./img/ishasub1.png";
      der.alt = "Isha";
      der.dataset.textoRuta = "personajes.isha";
    }
  } else if (escena === "sub2") {
    document.body.classList.add("modo-sub2");
    if (izq) {
      izq.src = "./img/maliodassub2.png";
      izq.alt = "Meliodas";
      izq.dataset.textoRuta = "personajes.meliodas";
    }
    if (der) {
      der.src = "./img/vansub2.png";
      der.alt = "Ban";
      der.dataset.textoRuta = "personajes.ban";
    }
  } else {
    document.body.classList.add("modo-hub");
    if (izq) {
      izq.src = "./img/erenhub.png";
      izq.alt = "Eren";
      izq.dataset.textoRuta = "personajes.eren";
    }
    if (der) {
      der.src = "./img/arminhub.png";
      der.alt = "Armin";
      der.dataset.textoRuta = "personajes.armin";
    }
  }
}

// ==========================================
// 5. CONEXIÓN CON SUPABASE (REST API)
// ==========================================
async function sbFetch(tabla, query = "", opciones = {}) {
  const base = CONFIG.supabaseUrl.replace(/\/+$/, "").replace(/\/rest\/v1$/i, "");
  const url = `${base}/rest/v1/${encodeURIComponent(tabla)}${query ? `?${query}` : ""}`;
  const headers = {
    apikey: CONFIG.supabaseKey,
    "Content-Type": "application/json",
    ...(opciones.headers || {})
  };
  if (!CONFIG.supabaseKey.startsWith("sb_publishable_")) {
    headers.Authorization = `Bearer ${CONFIG.supabaseKey}`;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);
  try {
    return await fetch(url, { ...opciones, headers, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function leerErrorSupabase(resp) {
  try {
    const txt = await resp.text();
    const json = JSON.parse(txt);
    return json.message || json.hint || txt;
  } catch {
    return `HTTP ${resp.status}`;
  }
}

async function cargarProductos() {
  const c = DB.colsProductos;
  const cols = [c.id, c.nombre, c.imagen, c.descripcion].filter(Boolean).join(",");
  const resp = await sbFetch(DB.tablaProductos, `select=${cols}&order=${c.id}.asc`);

  if (!resp.ok) {
    const detalle = await leerErrorSupabase(resp);
    throw new Error(`Tabla "${DB.tablaProductos}": ${detalle}`);
  }

  const data = await resp.json();
  state.productos = (Array.isArray(data) ? data : []).map((row) => ({
    id: row[c.id],
    nombre: c.nombre ? row[c.nombre] ?? "" : "",
    imagen: c.imagen ? row[c.imagen] ?? "" : "",
    descripcion: c.descripcion ? row[c.descripcion] ?? "" : ""
  }));
}

async function cargarRespuestasPrevias() {
  const c = DB.colsRespuestas;
  const cols = [c.productoId, c.utilidad, c.deseo, c.compatibilidad, c.similar, c.nota]
    .filter(Boolean)
    .join(",");

  const resp = await sbFetch(DB.tablaRespuestas, `select=${cols}`);
  if (!resp.ok) {
    const detalle = await leerErrorSupabase(resp);
    return `Aviso en "${DB.tablaRespuestas}": ${detalle}`;
  }

  const data = await resp.json();
  state.respuestas = {};
  if (Array.isArray(data)) {
    for (const row of data) {
      const id = row[c.productoId];
      if (id !== undefined && id !== null) {
        state.respuestas[String(id)] = {
          utilidad: c.utilidad ? row[c.utilidad] : null,
          deseo: c.deseo ? row[c.deseo] : null,
          compatibilidad: c.compatibilidad ? row[c.compatibilidad] : null,
          similar: c.similar ? row[c.similar] : null,
          nota: c.nota ? row[c.nota] ?? "" : ""
        };
      }
    }
  }
  return "";
}

async function guardarEnSupabase(prodId, datos) {
  const c = DB.colsRespuestas;
  const payload = {};
  if (c.productoId) payload[c.productoId] = prodId;
  if (c.utilidad) payload[c.utilidad] = datos.utilidad;
  if (c.deseo) payload[c.deseo] = datos.deseo;
  if (c.compatibilidad) payload[c.compatibilidad] = datos.compatibilidad;
  if (c.similar) payload[c.similar] = datos.similar;
  if (c.nota) payload[c.nota] = datos.nota;
  if (c.actualizadoEn) payload[c.actualizadoEn] = new Date().toISOString();

  setStatus(t("estados.guardando"));

  const resp = await sbFetch(DB.tablaRespuestas, `on_conflict=${encodeURIComponent(c.productoId)}`, {
    method: "POST",
    headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
    body: JSON.stringify(payload)
  });

  if (!resp.ok) {
    const detalle = await leerErrorSupabase(resp);
    setStatus(`Error al guardar (${DB.tablaRespuestas}): ${detalle}`, "error");
    return false;
  }

  state.respuestas[String(prodId)] = datos;
  setStatus(t("estados.guardadoOk"), "ok");
  return true;
}

// ==========================================
// 6. MÚSICA Y PERSONAJES
// ==========================================
function configurarMusica() {
  const btn = document.getElementById("toggleMusicBtn");
  const box = document.getElementById("musicEmbed");
  if (!btn || !box) return;

  let url = t("musica.spotifyUrl", CONFIG.spotifyUrlFallback) || CONFIG.spotifyUrlFallback;
  if (url.includes("open.spotify.com/") && !url.includes("/embed/")) {
    url = url.replace("open.spotify.com/", "open.spotify.com/embed/");
  }

  box.innerHTML = `
    <iframe
      src="${esc(url)}"
      title="${esc(t("musica.tituloIframe"))}"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy">
    </iframe>
  `;

  const textoOcultar = t("musica.ocultar", "ShuShu");
  const textoMostrar = t("musica.mostrar", "I love You");
  btn.textContent = textoOcultar;

  btn.addEventListener("click", () => {
    const oculto = box.style.display === "none";
    box.style.display = oculto ? "block" : "none";
    btn.textContent = oculto ? textoOcultar : textoMostrar;
  });
}

function configurarPersonajes() {
  const overlay = document.getElementById("overlayPersonaje");
  const box = document.getElementById("textoPersonajeCentro");
  const izq = document.getElementById("personajeIzq");
  const der = document.getElementById("personajeDer");
  if (!overlay || !box) return;

  let activo = null;

  const mostrar = (el) => {
    const ruta = el?.dataset?.textoRuta;
    const msg = ruta ? t(ruta) : "";
    if (!msg) return;
    activo = el;
    box.innerHTML = parrafoHtml(msg);
    overlay.classList.add("activo");
    box.classList.add("activo");
  };

  const ocultar = () => {
    activo = null;
    overlay.classList.remove("activo");
    box.classList.remove("activo");
  };

  const vincular = (el) => {
    if (!el) return;
    el.addEventListener("mouseenter", () => mostrar(el));
    el.addEventListener("mouseleave", ocultar);
    el.addEventListener("focus", () => mostrar(el));
    el.addEventListener("blur", ocultar);
    el.addEventListener("click", (e) => {
      e.stopPropagation();
      if (activo === el && box.classList.contains("activo")) ocultar();
      else mostrar(el);
    });
  };

  vincular(izq);
  vincular(der);
  overlay.addEventListener("click", ocultar);
  box.addEventListener("click", ocultar);
}

// ==========================================
// 7. NAVEGACIÓN ENTRE HUB Y SUBPÁGINAS
// ==========================================
function navegarA(rutaHash) {
  const destino = rutaHash.startsWith("#") ? rutaHash : `#${rutaHash}`;
  if (window.location.hash === destino) {
    renderSegunHash();
  } else {
    window.location.hash = destino;
  }
  subirAlTope();
}

function renderSegunHash(mantenerEstado = false) {
  const hash = (window.location.hash || "#home").toLowerCase();
  if (hash === "#skincare") {
    renderBienvenida(mantenerEstado);
  } else if (hash === "#sub2") {
    renderSub2();
  } else if (hash === "#sub3") {
    renderSubpaginaExtra("sub3");
  } else {
    renderHub(mantenerEstado);
  }
}

function botonVolverHomeHtml() {
  return `
    <div class="back-home-row">
      <button type="button" class="back-home-btn" id="btnVolverHome">
        ${esc(t("hub.volver"))}
      </button>
    </div>
  `;
}

function vincularBotonVolverHome() {
  document.getElementById("btnVolverHome")?.addEventListener("click", () => {
    navegarA("#home");
  });
}

// ==========================================
// 8. RENDERIZADO DE PANTALLAS
// ==========================================
function actualizarProgreso() {
  const el = document.getElementById("progresoText");
  if (!el) return;

  if (state.pantalla === "hub") {
    el.textContent = t("hub.headerPill");
  } else if (state.pantalla === "sub2") {
    el.textContent = t("sub2.titulo");
  } else if (state.pantalla === "sub3") {
    el.textContent = t("sub3.titulo");
  } else if (state.pantalla === "final") {
    el.textContent = t("header.completado");
  } else if (!state.productos.length) {
    el.textContent = t("header.sinProductos");
  } else if (state.pantalla === "inicio") {
    el.textContent = fmt(t("header.productosListos"), { total: state.productos.length });
  } else {
    el.textContent = fmt(t("header.progresoProducto"), {
      actual: state.indice + 1,
      total: state.productos.length
    });
  }
}

function renderHub(mantenerEstado = false) {
  state.pantalla = "hub";
  aplicarEscena("hub");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();

  const card = document.getElementById("mainCard");
  const total = state.productos.length;
  const contestadas = contarRespuestasValidas();
  const badgeSkinCare = total
    ? contestadas > 0
      ? `${contestadas}/${total} listas`
      : `${total} productos`
    : "Cargando...";

  card.innerHTML = `
    <div class="card-progress-track">
      <div class="card-progress-fill" style="width:100%"></div>
    </div>
    <div class="card-anim">
      <span class="card-badge">${esc(t("hub.badge"))}</span>
      <h2 class="card-title">${esc(t("hub.titulo"))}</h2>
      <p class="card-parrafo">${parrafoHtml(t("hub.descripcion"))}</p>

      <div class="hub-grid">
        <button type="button" class="hub-btn destacado" id="btnIrSkinCare">
          <div class="hub-btn-top">
            <span class="hub-btn-title">${esc(t("hub.sub1Titulo"))}</span>
            <span class="hub-btn-badge cyan">${esc(badgeSkinCare)}</span>
          </div>
          <span class="hub-btn-desc">${esc(t("hub.sub1Desc"))}</span>
        </button>

        <button type="button" class="hub-btn destacado" id="btnIrSub2">
          <div class="hub-btn-top">
            <span class="hub-btn-title">${esc(t("hub.sub2Titulo"))}</span>
            <span class="hub-btn-badge">${esc(t("hub.sub2Badge"))}</span>
          </div>
          <span class="hub-btn-desc">${esc(t("hub.sub2Desc"))}</span>
        </button>

        <button type="button" class="hub-btn" id="btnIrSub3">
          <div class="hub-btn-top">
            <span class="hub-btn-title">${esc(t("hub.sub3Titulo"))}</span>
            <span class="hub-btn-badge">${esc(t("hub.sub3Badge"))}</span>
          </div>
          <span class="hub-btn-desc">${esc(t("hub.sub3Desc"))}</span>
        </button>
      </div>
    </div>
  `;

  if (!mantenerEstado) setStatus("");

  document.getElementById("btnIrSkinCare")?.addEventListener("click", () => navegarA("#skincare"));
  document.getElementById("btnIrSub2")?.addEventListener("click", () => navegarA("#sub2"));
  document.getElementById("btnIrSub3")?.addEventListener("click", () => navegarA("#sub3"));
}

function elegirFraseSinRepetir(lista) {
  if (!Array.isArray(lista) || !lista.length) return "";
  if (lista.length === 1) return lista[0];
  const candidatas = lista.filter((f) => f !== state.sub2FraseActual);
  const pool = candidatas.length ? candidatas : lista;
  return pool[Math.floor(Math.random() * pool.length)];
}

function renderSub2() {
  state.pantalla = "sub2";
  aplicarEscena("sub2");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();
  setStatus("");

  const animos = TEXTOS.sub2.animos || [];
  const animoActivo = animos.find((a) => a.id === state.sub2AnimoId) || animos[0];
  if (animoActivo) {
    state.sub2AnimoId = animoActivo.id;
    state.sub2FraseActual = elegirFraseSinRepetir(animoActivo.frases);
  }

  const card = document.getElementById("mainCard");
  card.innerHTML = `
    <div class="card-progress-track">
      <div class="card-progress-fill" style="width:100%"></div>
    </div>
    <div class="card-anim">
      ${botonVolverHomeHtml()}
      <span class="card-badge">${esc(t("sub2.badge"))}</span>
      <h2 class="card-title">${esc(t("sub2.titulo"))}</h2>
      <p class="card-parrafo">${parrafoHtml(t("sub2.intro"))}</p>

      <div class="sub2-mood-label">${esc(t("sub2.labelAnimos"))}</div>
      <div class="sub2-mood-grid">
        ${animos
          .map(
            (a) =>
              `<button type="button" class="sub2-mood-btn${a.id === state.sub2AnimoId ? " active" : ""}" data-animo="${esc(a.id)}">${esc(a.boton)}</button>`
          )
          .join("")}
      </div>

      <div id="sub2QuoteContainer">
        <div class="sub2-quote-box">
          <div class="sub2-quote-mark">“</div>
          <span class="sub2-quote-tag">${esc(animoActivo ? animoActivo.etiqueta : "")}</span>
          <p class="sub2-quote-text">${parrafoHtml(state.sub2FraseActual)}</p>
          <p class="sub2-quote-pd">${esc(animoActivo ? animoActivo.pd : "")}</p>
        </div>
      </div>

      <button type="button" id="btnSub2Otra" class="sub2-random-btn">
        ${esc(t("sub2.botonOtra"))}
      </button>
    </div>
  `;

  vincularBotonVolverHome();

  const actualizarCajaFrase = (etiqueta, frase, pd) => {
    state.sub2FraseActual = frase;
    const cont = document.getElementById("sub2QuoteContainer");
    if (!cont) return;
    cont.innerHTML = `
      <div class="sub2-quote-box">
        <div class="sub2-quote-mark">“</div>
        <span class="sub2-quote-tag">${esc(etiqueta)}</span>
        <p class="sub2-quote-text">${parrafoHtml(frase)}</p>
        <p class="sub2-quote-pd">${esc(pd)}</p>
      </div>
    `;
  };

  card.querySelectorAll(".sub2-mood-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.animo;
      const elegido = animos.find((a) => a.id === id);
      if (!elegido) return;
      state.sub2AnimoId = id;
      card.querySelectorAll(".sub2-mood-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      actualizarCajaFrase(elegido.etiqueta, elegirFraseSinRepetir(elegido.frases), elegido.pd);
    });
  });

  document.getElementById("btnSub2Otra")?.addEventListener("click", () => {
    const actual = animos.find((a) => a.id === state.sub2AnimoId);
    const todas = [
      ...(actual ? actual.frases.map((f) => ({ etiqueta: actual.etiqueta, frase: f, pd: actual.pd })) : []),
      ...(TEXTOS.sub2.frasesExtra || []).map((f) => ({
        etiqueta: t("sub2.badge"),
        frase: f,
        pd: t("sub2.pdExtra")
      }))
    ];
    const filtradas = todas.filter((item) => item.frase !== state.sub2FraseActual);
    const pool = filtradas.length ? filtradas : todas;
    if (!pool.length) return;
    const elegida = pool[Math.floor(Math.random() * pool.length)];
    actualizarCajaFrase(elegida.etiqueta, elegida.frase, elegida.pd);
  });
}

function renderSubpaginaExtra(clave) {
  state.pantalla = clave;
  aplicarEscena("hub");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();
  setStatus("");

  const card = document.getElementById("mainCard");
  card.innerHTML = `
    <div class="card-progress-track">
      <div class="card-progress-fill" style="width:100%"></div>
    </div>
    <div class="card-anim">
      ${botonVolverHomeHtml()}
      <span class="card-badge">${esc(t(`${clave}.badge`))}</span>
      <h2 class="card-title">${esc(t(`${clave}.titulo`))}</h2>
      <div class="sub-placeholder-box">
        ${parrafoHtml(t(`${clave}.mensaje`))}
      </div>
      <button type="button" id="btnRegresarHub" class="primary" style="width:100%;">
        ${esc(t("hub.volver"))}
      </button>
    </div>
  `;

  vincularBotonVolverHome();
  document.getElementById("btnRegresarHub")?.addEventListener("click", () => navegarA("#home"));
}

function renderBienvenida(mantenerEstado = false) {
  state.pantalla = "inicio";
  aplicarEscena("sub1");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();

  const card = document.getElementById("mainCard");
  const contestadas = contarRespuestasValidas();
  const hayProductos = state.productos.length > 0;
  const tieneParcial = hayProductos && contestadas > 0 && contestadas < state.productos.length;
  const porcentajeInicial = hayProductos
    ? Math.round((contestadas / state.productos.length) * 100)
    : 0;

  card.innerHTML = `
    <div class="card-progress-track">
      <div class="card-progress-fill" style="width:${porcentajeInicial}%"></div>
    </div>
    <div class="card-anim">
      ${botonVolverHomeHtml()}
      <span class="card-badge">${esc(t("bienvenida.badge"))}</span>
      <h2 class="card-title">${esc(t("bienvenida.titulo"))}</h2>
      <p class="card-parrafo">${parrafoHtml(t("bienvenida.parrafo1"))}</p>
      <p class="card-parrafo">${parrafoHtml(t("bienvenida.parrafo2"))}</p>
      ${
        contestadas > 0
          ? `<p class="card-meta">${esc(fmt(t("bienvenida.respuestasGuardadas"), { cantidad: contestadas }))}</p>`
          : ""
      }
      <button type="button" id="btnEmpezar" class="primary" style="width:100%;" ${hayProductos ? "" : "disabled"}>
        ${esc(t("bienvenida.botonEmpezar"))}
      </button>
      ${
        tieneParcial
          ? `<button type="button" id="btnContinuar" class="secondary" style="width:100%;margin-top:10px;">${esc(t("bienvenida.botonContinuar"))}</button>`
          : ""
      }
    </div>
  `;

  if (!mantenerEstado) setStatus("");
  vincularBotonVolverHome();

  document.getElementById("btnEmpezar")?.addEventListener("click", () => {
    state.indice = 0;
    renderTarjeta();
    subirAlTope();
  });

  document.getElementById("btnContinuar")?.addEventListener("click", () => {
    const idx = state.productos.findIndex((p) => !state.respuestas[String(p.id)]);
    state.indice = idx >= 0 ? idx : 0;
    renderTarjeta();
    subirAlTope();
  });
}

function renderTarjeta(mantenerEstado = false) {
  state.pantalla = "tarjeta";
  aplicarEscena("sub1");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();

  const card = document.getElementById("mainCard");
  const prod = state.productos[state.indice];
  if (!prod) {
    card.innerHTML = `
      <div class="card-anim">
        ${botonVolverHomeHtml()}
        <p class="card-parrafo">${esc(t("estados.tablaVacia"))}</p>
      </div>
    `;
    vincularBotonVolverHome();
    return;
  }

  const prev = state.respuestas[String(prod.id)] || {};
  const utilidad = prev.utilidad ?? 5;
  const deseo = prev.deseo ?? 5;
  const compat = prev.compatibilidad ?? "";
  const similar = prev.similar ?? "";
  const nota = prev.nota ?? "";

  const formatoScore = t("preguntas.formatoPuntaje", "{valor}/10");
  const descLimpia = prod.descripcion.trim();
  const descLarga = descLimpia.length > 155;
  const esUltimo = state.indice >= state.productos.length - 1;
  const porcentaje = Math.round(((state.indice + 1) / state.productos.length) * 100);

  const botonesGrupo = (grupo, lista, activo) =>
    lista
      .map(
        (op) =>
          `<button type="button" class="opt-btn${String(op) === String(activo) ? " active" : ""}" data-grupo="${grupo}" data-valor="${esc(op)}">${esc(op)}</button>`
      )
      .join("");

  card.innerHTML = `
    <div class="card-progress-track">
      <div class="card-progress-fill" style="width:${porcentaje}%"></div>
    </div>
    <div class="card-anim">
      ${botonVolverHomeHtml()}

      <div class="card-top">
        <span class="card-badge">${esc(detectarCategoria(prod.nombre))}</span>
        <span class="card-index-pill">#${state.indice + 1} / ${state.productos.length}</span>
      </div>

      <h2 class="card-title">${esc(prod.nombre)}</h2>

      ${
        prod.imagen
          ? `<div class="contenedor-imagen"><img src="${esc(prod.imagen)}" alt="${esc(prod.nombre)}" class="imagen-zoom" onerror="this.parentElement.style.display='none'" /></div>`
          : ""
      }

      ${
        descLimpia
          ? `
            <div class="producto-descripcion-box">
              <div class="producto-descripcion-titulo">Sobre este producto</div>
              <div class="producto-descripcion-contenido${descLarga ? " colapsada" : ""}" id="descContenido">
                ${descripcionHtml(descLimpia)}
              </div>
              ${descLarga ? `<button type="button" class="desc-toggle-btn" id="btnDesc">Ver descripción completa</button>` : ""}
            </div>
          `
          : ""
      }

      <hr class="card-divider" />

      <div class="question">
        <div class="question-label">
          <span>1. ${esc(t("preguntas.utilidad"))}</span>
          <span class="score-pill" id="utilidadVal">${esc(fmt(formatoScore, { valor: utilidad }))}</span>
        </div>
        <input type="range" id="utilidadRange" min="1" max="10" value="${esc(utilidad)}" />
      </div>

      <div class="question">
        <div class="question-label">
          <span>2. ${esc(t("preguntas.deseo"))}</span>
          <span class="score-pill" id="deseoVal">${esc(fmt(formatoScore, { valor: deseo }))}</span>
        </div>
        <input type="range" id="deseoRange" min="1" max="10" value="${esc(deseo)}" />
      </div>

      <div class="question">
        <div class="question-label"><span>3. ${esc(t("preguntas.compatibilidad"))}</span></div>
        <div class="options">${botonesGrupo("compatibilidad", arr("opcionesCompatibilidad"), compat)}</div>
      </div>

      <div class="question">
        <div class="question-label"><span>4. ${esc(t("preguntas.similar"))}</span></div>
        <div class="options">${botonesGrupo("similar", arr("opcionesSimilar"), similar)}</div>
      </div>

      <div class="question">
        <div class="question-label"><span>5. ${esc(t("preguntas.nota"))}</span></div>
        <textarea id="notaInput" maxlength="500" placeholder="${esc(t("preguntas.placeholderNota"))}">${esc(nota)}</textarea>
      </div>

      <div class="skip-row">
        <button type="button" class="skip-btn" id="btnSaltar">${esc(t("botones.saltar"))}</button>
      </div>

      <div class="nav">
        <button type="button" class="secondary" id="btnAnterior" ${state.indice === 0 ? "disabled" : ""}>
          ${esc(t("botones.anterior"))}
        </button>
        <button type="button" class="primary" id="btnSiguiente">
          ${esc(esUltimo ? t("botones.terminar") : t("botones.siguiente"))}
        </button>
      </div>
    </div>
  `;

  if (!mantenerEstado) setStatus("");
  vincularBotonVolverHome();

  // Toggle descripción
  document.getElementById("btnDesc")?.addEventListener("click", (e) => {
    const box = document.getElementById("descContenido");
    const colapsada = box.classList.toggle("colapsada");
    e.currentTarget.textContent = colapsada ? "Ver descripción completa" : "Ver menos";
  });

  // Sliders en vivo
  const uRange = document.getElementById("utilidadRange");
  uRange?.addEventListener("input", () => {
    document.getElementById("utilidadVal").textContent = fmt(formatoScore, { valor: uRange.value });
  });

  const dRange = document.getElementById("deseoRange");
  dRange?.addEventListener("input", () => {
    document.getElementById("deseoVal").textContent = fmt(formatoScore, { valor: dRange.value });
  });

  // Selección de botones
  card.querySelectorAll(".opt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const grupo = btn.dataset.grupo;
      card.querySelectorAll(`.opt-btn[data-grupo="${grupo}"]`).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  const leerFormulario = () => ({
    utilidad: Number(document.getElementById("utilidadRange").value),
    deseo: Number(document.getElementById("deseoRange").value),
    compatibilidad: card.querySelector('[data-grupo="compatibilidad"].active')?.dataset.valor || null,
    similar: card.querySelector('[data-grupo="similar"].active')?.dataset.valor || null,
    nota: document.getElementById("notaInput").value.trim()
  });

  const btnAnt = document.getElementById("btnAnterior");
  const btnSig = document.getElementById("btnSiguiente");
  const btnSal = document.getElementById("btnSaltar");

  const bloquear = (flag) => {
    btnAnt.disabled = flag || state.indice === 0;
    btnSig.disabled = flag;
    btnSal.disabled = flag;
  };

  const avanzar = () => {
    if (state.indice < state.productos.length - 1) {
      state.indice += 1;
      renderTarjeta(true);
    } else {
      renderFinal();
    }
    subirAlTope();
  };

  btnAnt.addEventListener("click", async () => {
    if (state.indice <= 0) return;
    bloquear(true);
    await guardarEnSupabase(prod.id, leerFormulario());
    state.indice -= 1;
    renderTarjeta(true);
    subirAlTope();
  });

  btnSig.addEventListener("click", async () => {
    bloquear(true);
    const ok = await guardarEnSupabase(prod.id, leerFormulario());
    if (ok) avanzar();
    else bloquear(false);
  });

  btnSal.addEventListener("click", async () => {
    bloquear(true);
    const ok = await guardarEnSupabase(prod.id, {
      utilidad: null,
      deseo: null,
      compatibilidad: "No me interesa",
      similar: null,
      nota: document.getElementById("notaInput").value.trim()
    });
    if (ok) avanzar();
    else bloquear(false);
  });
}

function renderFinal() {
  state.pantalla = "final";
  aplicarEscena("sub1");
  document.body.classList.add("final-iluminado");
  actualizarProgreso();

  const card = document.getElementById("mainCard");
  card.innerHTML = `
    <div class="card-progress-track">
      <div class="card-progress-fill" style="width:100%"></div>
    </div>
    <div class="card-anim">
      ${botonVolverHomeHtml()}
      <span class="card-badge">${esc(t("final.badge"))}</span>
      <h2 class="card-title">${esc(t("final.titulo"))}</h2>
      <p class="card-parrafo">${parrafoHtml(t("final.mensaje"))}</p>
      <button type="button" id="btnRevisar" class="primary" style="width:100%;">
        ${esc(t("botones.revisar"))}
      </button>
      <button type="button" id="btnFinalHome" class="secondary" style="width:100%;margin-top:10px;">
        ${esc(t("hub.volver"))}
      </button>
    </div>
  `;

  vincularBotonVolverHome();
  document.getElementById("btnFinalHome")?.addEventListener("click", () => navegarA("#home"));
  document.getElementById("btnRevisar")?.addEventListener("click", () => {
    state.indice = 0;
    renderTarjeta();
    subirAlTope();
  });
}

// ==========================================
// 9. ARRANQUE
// ==========================================
async function init() {
  document.title = t("meta.tituloPestana");
  const tituloEl = document.getElementById("tituloApp");
  if (tituloEl) tituloEl.textContent = t("header.tituloApp");

  const musEl = document.getElementById("musicaTitulo");
  if (musEl) {
    const sub = t("musica.subtitulo", ":3");
    musEl.textContent = sub.startsWith("♫") ? sub : `♫ ${sub}`;
  }

  configurarMusica();
  configurarPersonajes();
  window.addEventListener("hashchange", () => renderSegunHash());

  setStatus(t("estados.cargando"));
  renderSegunHash(true);

  try {
    await cargarProductos();
    const avisoRespuestas = await cargarRespuestasPrevias();
    if (avisoRespuestas) {
      if (state.pantalla === "hub" || state.pantalla === "inicio") renderSegunHash(true);
      setStatus(avisoRespuestas, "error");
    } else {
      if (state.pantalla === "hub" || state.pantalla === "inicio") renderSegunHash(false);
      else setStatus("");
    }
  } catch (err) {
    console.error(err);
    if (state.pantalla === "hub" || state.pantalla === "inicio") renderSegunHash(true);
    setStatus(err.message || "Error al conectar con Supabase.", "error");
  }
}

document.addEventListener("DOMContentLoaded", init);