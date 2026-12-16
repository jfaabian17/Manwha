// ==========================================
// 1. CONFIGURACIÓN GENERAL
// ==========================================
const CONFIG = {
  supabaseUrl: "https://ruetqfjscrsupixkfytk.supabase.co",
  supabaseKey: "sb_publishable_DaI-wwbfSjbUTuJl6h-BTQ_P_Hh1Ef7",
  spotifyUrlFallback: "https://open.spotify.com/embed/playlist/3CjUcImhqtixRWPey4GAyR?utm_source=generator&theme=0"
};

// ==========================================
// 2. TODOS LOS TEXTOS DE LA WEB
// ==========================================
const TEXTOS = {
  meta: {
    tituloPestana: "Para mi princesa :3"
  },
  header: {
    tituloApp: "El regalo de mi princesa"
  },
  hub: {
    headerPill: "Menú principal :3",
    badge: "Home",
    titulo: "Elige a dónde ir, mi princesa",
    descripcion: "Aquí tienes tus sorpresas y secciones especiales de cumpleaños. Puedes entrar a cualquiera cuando quieras.",
    volver: "← Volver al inicio",
    sub1Titulo: "🎮 Reto de Preguntas",
    sub1Desc: "5 preguntas sobre mí, 5 preguntas tuyas para mí y el marcador final.",
    sub2Titulo: "💌 Ábrelo cuando lo necesites",
    sub2Desc: "Frases y recordatorios para cuando tengas un día pesado o necesites ánimo.",
    sub2Badge: "Para ti :3",
    sub3Titulo: "📜 100 Razones Para Amarte",
    sub3Desc: "Una carta especial de 12 páginas guardada aquí para cuando quieras volver a leerla.",
    sub3Badge: "12 páginas",
    sub4Titulo: "🎟️ Cuponera de Cumpleaños",
    sub4Desc: "Vales especiales que podrás canjear conmigo cuando quieras.",
    sub4Badge: "Próximamente",
    sub5Titulo: "🎂 Sorpresa de Cumpleaños",
    sub5Desc: "Un último detalle interactivo para celebrar tu día.",
    sub5Badge: "¡Ábreme! 🎂"
  },
  sub1: {
    headerPill: "Reto 5 vs 5 :3"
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
    badge: "Carta • 12 páginas",
    titulo: "100 Razones Para Amarte y Algunas Más",
    intro: "Una carta que hice para ti y quise guardar aquí para que siempre puedas volver a leerla, princesa.",
    totalPaginas: 12,
    rutaCarpeta: "./img/",
    extension: ".png",
    paginaActual: "Página {actual} de {total}",
    todasPaginas: "12 páginas + nota final",
    notaFinalPill: "Nota final ✨",
    notaFinalBadge: "Para ti • Feliz cumpleaños 🎂",
    notaFinalTitulo: "Y después de estas 100 razones...",
    notaFinalTexto: "Es impresionante ver todo el tiempo que ha pasado, princesa jaja.\n\nTodas nuestras peleas, todas nuestras noches en vela, todas nuestras bromas, todos los días que me maltratas y hasta el día que te rayé la pata. Y a pesar de casi matarnos en BPO, de a veces dejar de hablarnos por un rato y al final siempre terminar arreglándonos, aquí seguimos: estando juntos, apoyándonos y creando esas historias raras y locas que solo nosotros entendemos.\n\nGracias por cada momento y por seguir siendo tú. De corazón, princesa: feliz cumpleaños. 🎂✨",
    modoCascada: "Ver todas (cascada) 📜",
    modoPaginas: "Ver hoja por hoja 📖",
    anterior: "← Anterior",
    siguiente: "Siguiente →",
    subirCarta: "↑ Volver arriba"
  },
  sub4: {
    badge: "Sub 4",
    titulo: "Cuponera de Cumpleaños",
    mensaje: "Aquí irán tus vales de cumpleaños listos para canjear."
  },
  sub5: {
    badge: "Sub 5",
    titulo: "Sorpresa de Cumpleaños",
    mensaje: "Aquí irá tu pastel interactivo de cumpleaños con sorpresa final."
  },
  musica: {
    subtitulo: ":3",
    ocultar: "ShuShu",
    mostrar: "I love You",
    tituloIframe: "Playlist para ti mi princesa",
    spotifyUrl: CONFIG.spotifyUrlFallback
  },
  personajes: {
    eren: "Porque nací en este mundo.",
    armin: "Agua en llamas, tierras de hielo, campos de arena... El que vea esas cosas será la persona más libre del mundo.",
    jinx: "Pensé que tal vez podrías quererme como antes. Aunque soy... diferente.",
    isha: ":3",
    meliodas: "No importa qué mentiras digas, no puedes engañar a tu propio corazón.",
    ban: "¿De qué me sirve ser inmortal si no puedo proteger lo que más me importa?",
    tanjiro: "No importa cuántas veces caigas, mientras sigas levantándote, nunca habrás perdido.",
    shinobu: "La luna es hermosa, ¿no crees?",
    taeju: "Feliz cumpleaños, princesa. Hoy pide el deseo que quieras.",
    yun: "Que este nuevo año te traiga solo días bonitos y mucha calma :3"
  }
};

const state = {
  pantalla: "hub", // "hub" | "sub1" | "sub2" | "sub3" | "sub4" | "sub5"
  sub2AnimoId: "pesado",
  sub2FraseActual: "",
  sub3Pagina: 1,
  sub3Cascada: false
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

function subirALaTarjeta() {
  const card = document.getElementById("mainCard");
  if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
  else subirAlTope();
}

function crearContextoModulo() {
  return {
    config: CONFIG,
    t,
    fmt,
    esc,
    parrafoHtml,
    setStatus,
    navegarA,
    botonVolverHomeHtml,
    vincularBotonVolverHome
  };
}

// ==========================================
// 4. ESCENAS (FONDO Y PERSONAJES POR SECCIÓN)
// ==========================================
function aplicarEscena(escena) {
  const izq = document.getElementById("personajeIzq");
  const der = document.getElementById("personajeDer");

  document.body.classList.remove("modo-hub", "modo-sub1", "modo-sub2", "modo-sub3", "modo-sub5");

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
  } else if (escena === "sub3") {
    document.body.classList.add("modo-sub3");
    if (izq) {
      izq.src = "./img/tanjirosub3.png";
      izq.alt = "Tanjiro";
      izq.dataset.textoRuta = "personajes.tanjiro";
    }
    if (der) {
      der.src = "./img/shinobusub3.png";
      der.alt = "Shinobu";
      der.dataset.textoRuta = "personajes.shinobu";
    }
  } else if (escena === "sub5") {
    document.body.classList.add("modo-sub5");
    if (izq) {
      izq.src = "./img/taejusub5.png";
      izq.alt = "Taeju";
      izq.dataset.textoRuta = "personajes.taeju";
    }
    if (der) {
      der.src = "./img/yunsub5.png";
      der.alt = "Yun";
      der.dataset.textoRuta = "personajes.yun";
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
// 5. MÚSICA Y PERSONAJES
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
// 6. NAVEGACIÓN ENTRE HUB Y SUBPÁGINAS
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

function renderSegunHash() {
  if (window.Sub5) window.Sub5.detenerConfeti();

  let hash = (window.location.hash || "#home").toLowerCase();
  try {
    hash = decodeURIComponent(hash);
  } catch {}

  if (hash === "#preguntas" || hash === "#sub1" || hash === "#skincare") {
    renderSub1();
  } else if (hash === "#frases-para-ti" || hash === "#frases para ti") {
    renderSub2();
  } else if (hash === "#100-razones" || hash === "#100 razones") {
    renderSub3();
  } else if (hash === "#sub4") {
    renderSubPlaceholder("sub4");
  } else if (hash === "#sorpresa" || hash === "#sub5") {
    renderSub5();
  } else {
    renderHub();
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
// 7. RENDERIZADO DE PANTALLAS
// ==========================================
function actualizarProgreso() {
  const el = document.getElementById("progresoText");
  if (!el) return;

  if (state.pantalla === "hub") {
    el.textContent = t("hub.headerPill");
  } else if (state.pantalla === "sub1") {
    el.textContent = t("sub1.headerPill");
  } else if (state.pantalla === "sub2") {
    el.textContent = t("sub2.titulo");
  } else if (state.pantalla === "sub3") {
    const total = TEXTOS.sub3.totalPaginas || 12;
    if (state.sub3Cascada) {
      el.textContent = t("sub3.todasPaginas");
    } else if (state.sub3Pagina > total) {
      el.textContent = t("sub3.notaFinalPill");
    } else {
      el.textContent = fmt(t("sub3.paginaActual"), {
        actual: state.sub3Pagina,
        total
      });
    }
  } else if (state.pantalla === "sub4") {
    el.textContent = t("sub4.titulo");
  } else if (state.pantalla === "sub5") {
    el.textContent = t("sub5.titulo");
  }
}

function renderHub() {
  state.pantalla = "hub";
  aplicarEscena("hub");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();
  setStatus("");

  const badgeSub1 = window.Sub1 ? window.Sub1.obtenerBadgeHub() : "5 vs 5";
  const card = document.getElementById("mainCard");

  card.innerHTML = `
    <div class="card-progress-track">
      <div class="card-progress-fill" style="width:100%"></div>
    </div>
    <div class="card-anim">
      <span class="card-badge">${esc(t("hub.badge"))}</span>
      <h2 class="card-title">${esc(t("hub.titulo"))}</h2>
      <p class="card-parrafo">${parrafoHtml(t("hub.descripcion"))}</p>

      <div class="hub-grid">
        <button type="button" class="hub-btn destacado" id="btnIrSub1">
          <div class="hub-btn-top">
            <span class="hub-btn-title">${esc(t("hub.sub1Titulo"))}</span>
            <span class="hub-btn-badge cyan">${esc(badgeSub1)}</span>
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

        <button type="button" class="hub-btn destacado" id="btnIrSub3">
          <div class="hub-btn-top">
            <span class="hub-btn-title">${esc(t("hub.sub3Titulo"))}</span>
            <span class="hub-btn-badge">${esc(t("hub.sub3Badge"))}</span>
          </div>
          <span class="hub-btn-desc">${esc(t("hub.sub3Desc"))}</span>
        </button>

        <button type="button" class="hub-btn" id="btnIrSub4">
          <div class="hub-btn-top">
            <span class="hub-btn-title">${esc(t("hub.sub4Titulo"))}</span>
            <span class="hub-btn-badge">${esc(t("hub.sub4Badge"))}</span>
          </div>
          <span class="hub-btn-desc">${esc(t("hub.sub4Desc"))}</span>
        </button>

        <button type="button" class="hub-btn destacado" id="btnIrSub5">
          <div class="hub-btn-top">
            <span class="hub-btn-title">${esc(t("hub.sub5Titulo"))}</span>
            <span class="hub-btn-badge">${esc(t("hub.sub5Badge"))}</span>
          </div>
          <span class="hub-btn-desc">${esc(t("hub.sub5Desc"))}</span>
        </button>
      </div>
    </div>
  `;

  document.getElementById("btnIrSub1")?.addEventListener("click", () => navegarA("#preguntas"));
  document.getElementById("btnIrSub2")?.addEventListener("click", () => navegarA("#frases-para-ti"));
  document.getElementById("btnIrSub3")?.addEventListener("click", () => navegarA("#100-razones"));
  document.getElementById("btnIrSub4")?.addEventListener("click", () => navegarA("#sub4"));
  document.getElementById("btnIrSub5")?.addEventListener("click", () => navegarA("#sorpresa"));
}

function renderSub1() {
  state.pantalla = "sub1";
  aplicarEscena("sub1");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();
  setStatus("");

  if (window.Sub1) {
    window.Sub1.render(crearContextoModulo());
  }
}

function renderSub5() {
  state.pantalla = "sub5";
  aplicarEscena("sub5");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();
  setStatus("");

  if (window.Sub5) {
    window.Sub5.render(crearContextoModulo());
  }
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
      <button type="button" id="btnSub2Home" class="secondary" style="width:100%;margin-top:10px;">
        ${esc(t("hub.volver"))}
      </button>
    </div>
  `;

  vincularBotonVolverHome();
  document.getElementById("btnSub2Home")?.addEventListener("click", () => navegarA("#home"));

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

function tarjetaFinalSub3Html() {
  return `
    <div class="sub3-final-card">
      <span class="sub3-final-badge">${esc(t("sub3.notaFinalBadge"))}</span>
      <h3 class="sub3-final-title">${esc(t("sub3.notaFinalTitulo"))}</h3>
      <p class="sub3-final-text">${parrafoHtml(t("sub3.notaFinalTexto"))}</p>
    </div>
  `;
}

function renderSub3() {
  state.pantalla = "sub3";
  aplicarEscena("sub3");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();
  setStatus("");

  const total = TEXTOS.sub3.totalPaginas || 12;
  const totalConFinal = total + 1;
  const esUltima = state.sub3Pagina >= totalConFinal;
  const carpeta = TEXTOS.sub3.rutaCarpeta || "./img/";
  const ext = TEXTOS.sub3.extension || ".png";
  const porcentaje = state.sub3Cascada
    ? 100
    : Math.round((state.sub3Pagina / totalConFinal) * 100);

  let paginasHtml = "";
  if (state.sub3Cascada) {
    for (let i = 1; i <= total; i++) {
      paginasHtml += `
        <div class="sub3-page-frame">
          <img src="${esc(`${carpeta}${i}${ext}`)}" alt="Página ${i} de ${total}" class="sub3-page-img" loading="lazy" />
          <div class="sub3-page-footer-tag">${esc(fmt(t("sub3.paginaActual"), { actual: i, total }))}</div>
        </div>
      `;
    }
    paginasHtml += tarjetaFinalSub3Html();
  } else if (state.sub3Pagina <= total) {
    const n = state.sub3Pagina;
    paginasHtml = `
      <div class="sub3-page-frame">
        <img src="${esc(`${carpeta}${n}${ext}`)}" alt="Página ${n} de ${total}" class="sub3-page-img" />
      </div>
    `;
  } else {
    paginasHtml = tarjetaFinalSub3Html();
  }

  const pillTexto = state.sub3Cascada
    ? t("sub3.todasPaginas")
    : state.sub3Pagina > total
      ? t("sub3.notaFinalPill")
      : fmt(t("sub3.paginaActual"), { actual: state.sub3Pagina, total });

  const card = document.getElementById("mainCard");
  card.innerHTML = `
    <div class="card-progress-track">
      <div class="card-progress-fill" style="width:${porcentaje}%"></div>
    </div>
    <div class="card-anim">
      ${botonVolverHomeHtml()}
      <span class="card-badge">${esc(t("sub3.badge"))}</span>
      <h2 class="card-title">${esc(t("sub3.titulo"))}</h2>
      <p class="card-parrafo">${parrafoHtml(t("sub3.intro"))}</p>

      <div class="sub3-toolbar">
        <span class="sub3-page-pill">${esc(pillTexto)}</span>
        <button type="button" class="sub3-mode-btn" id="btnSub3Modo">
          ${esc(state.sub3Cascada ? t("sub3.modoPaginas") : t("sub3.modoCascada"))}
        </button>
      </div>

      <div class="sub3-pages-wrap">
        ${paginasHtml}
      </div>

      ${
        state.sub3Cascada
          ? `
            <button type="button" class="primary" id="btnSub3Arriba" style="width:100%;">${esc(t("sub3.subirCarta"))}</button>
            <button type="button" class="secondary" id="btnSub3Home" style="width:100%;margin-top:10px;">${esc(t("hub.volver"))}</button>
          `
          : `
            <div class="nav">
              <button type="button" class="secondary" id="btnSub3Ant" ${state.sub3Pagina <= 1 ? "disabled" : ""}>
                ${esc(t("sub3.anterior"))}
              </button>
              <button type="button" class="primary" id="btnSub3Sig">
                ${esc(esUltima ? t("hub.volver") : t("sub3.siguiente"))}
              </button>
            </div>
          `
      }
    </div>
  `;

  vincularBotonVolverHome();

  document.getElementById("btnSub3Modo")?.addEventListener("click", () => {
    state.sub3Cascada = !state.sub3Cascada;
    renderSub3();
  });

  document.getElementById("btnSub3Ant")?.addEventListener("click", () => {
    if (state.sub3Pagina > 1) {
      state.sub3Pagina -= 1;
      renderSub3();
    }
  });

  document.getElementById("btnSub3Sig")?.addEventListener("click", () => {
    if (state.sub3Pagina < totalConFinal) {
      const yActual = window.scrollY;
      const vaAImagen = state.sub3Pagina + 1 <= total;

      if (vaAImagen) {
        card.style.minHeight = `${card.offsetHeight}px`;
      }

      state.sub3Pagina += 1;
      renderSub3();
      window.scrollTo({ top: yActual, behavior: "instant" });

      if (vaAImagen) {
        const img = card.querySelector(".sub3-page-img");
        const liberarAlto = () => {
          card.style.minHeight = "";
        };
        if (img && !img.complete) {
          img.addEventListener("load", liberarAlto, { once: true });
          img.addEventListener("error", liberarAlto, { once: true });
        } else {
          liberarAlto();
        }
      }
    } else {
      navegarA("#home");
    }
  });

  document.getElementById("btnSub3Arriba")?.addEventListener("click", () => subirALaTarjeta());
  document.getElementById("btnSub3Home")?.addEventListener("click", () => navegarA("#home"));
}

function renderSubPlaceholder(clave) {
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
      <button type="button" id="btnRegresarHub" class="secondary" style="width:100%;">
        ${esc(t("hub.volver"))}
      </button>
    </div>
  `;

  vincularBotonVolverHome();
  document.getElementById("btnRegresarHub")?.addEventListener("click", () => navegarA("#home"));
}

// ==========================================
// 8. ARRANQUE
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

  renderSegunHash();

  if (window.Sub1) {
    await window.Sub1.cargarDatos(crearContextoModulo(), true);
    if (state.pantalla === "hub") renderHub();
    else if (state.pantalla === "sub1") renderSub1();
  }
}

document.addEventListener("DOMContentLoaded", init);