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
    sub4Desc: "14 vales especiales que podrás canjear conmigo cuando quieras.",
    sub5Titulo: "🎂 Sorpresa de Cumpleaños",
    sub5Desc: "Un último detalle interactivo para celebrar tu día.",
    sub5Badge: "¡Ábreme! 🎂",
    sub6Titulo: "⚖️ ¿Por qué somos amigos?",
    sub6Desc: "Tú vs Yo: nuestras diferencias y por qué aun así funcionamos.",
    sub6Badge: "Tú y yo :3",
    sub7Titulo: "🕹️ Sala de Juegos",
    sub7Desc: "Ahorcado, Pixel Art, Raspa y Gana y Papel Burbuja.",
    sub7Badge: "4 juegos"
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
    titulo: "Cuponera de Cumpleaños"
  },
  sub5: {
    titulo: "Sorpresa de Cumpleaños"
  },
  sub6: {
    badge: "Tú vs Yo :3",
    titulo: "¿Por qué somos amigos?",
    intro: "A veces parecemos de mundos distintos, pero aquí está la prueba:",
    colTu: "TÚ",
    colYo: "YO",
    filas: [
      { tu: "Bajita", yo: "No tan alto" },
      { tu: "Ordenada", yo: "Bago" },
      { tu: "Linda", yo: "Normal" },
      { tu: "Te gusta vestirte linda", yo: "Me pongo lo primero que encuentro" },
      { tu: "Tienes hermano", yo: "No tengo hermano" },
      { tu: "Te gusta tener hermano", yo: "No me gustaria tener hermano" },
      { tu: "No entiendes matematicas", yo: "Me tiro matematicas" },
      { tu: "Te preocupas por mantener todo en orden", yo: "Me vale 3 hectarias de vrg si se acaba el mundo" },
      { tu: "Enojada te vez linda", yo: "Enojado puteo hasta a una inocente piedra" },
      { tu: "Esperas una vida tranquila y normal", yo: "Espero una vida con drogas, putas, alcohol y drogas" },
      { tu: "Te imoprta e interesa los actores de voz", yo: "Solo me fijo en los peinados" },
      { tu: "Te gusta el bl", yo: "Amo el yuri" },
      { tu: "No te gusta hacer alfas", yo: "No hago omegas" },
      { tu: "No soportas matar persoanjes", yo: "Amo hacernos llorar innecesariamente" },
      { tu: "Te gusta el chocolate", yo: "Odio el chocolate" },
      { tu: "Te gusta el masato", yo: "No me gusta el masato" },
      { tu: "Amas todas las temporadas de bnha", yo: "Solo me acuerdo de las peleas" },
      { tu: "Mi liar", yo: "Mi patito" },
      { tu: "Mi princesa", yo: "Mi bro" },
      { tu: "Gey", yo: "Lesbiana" },
      { tu: "Te preocupan los demas", yo: "Me preocupo por mi" },
      { tu: "Trata a los demas como quieres que te traten", yo: "Trata a los demas como sabes que te trataran" },
      { tu: "Ama dibujar", yo: "Odia cualquier metodo de expresion artistica donde se vea obligado a demostrar su nulo talento en la expresividad abstracta" },
      { tu: "Que no hagan evaluacion", yo: "Que valga el 90% porciento" },
      { tu: "Si todos hacen trampa yo sere la unica que no haga trampa", yo: "Si todos hacen trampa yo sere el primero en hacer trampa" },
      { tu: "Porno en manwha", yo: "Porno en 4k" },
      { tu: "Demuestra cuando se enoja", yo: "Se aleja cuando se enoja" },
      { tu: "Vive su vida", yo: "Vive en la paja" },
      { tu: "Se debe de hacer", yo: "Que paja" },
      { tu: "Vi en instagram", yo: "Vi en tiktok" },
      { tu: "Publica en sus redes", yo: "Ni redes tiene" },
      { tu: "No me quiere", yo: "Te amo" },
      { tu: "Te gusta la musica en ingles", yo: "Me gusta la musica en español" },
      { tu: "sk", yo: "morat" },
      { tu: "?!", yo: "!?" },
      { tu: "(hoy", yo: "k-96" },
      { tu: "Llega temprano al colegio", yo: "Llega tarde" },
      { tu: "Llega tarde A TODO PUTO LUGAR ", yo: "no llega :3" },
      { tu: "Youtube en TV", yo: "Youtube en mi cel" },
      { tu: "Le dice todo a su mami", yo: "Primero se muere y luego le dice a sus papas" },
      { tu: "Eres tu", yo: "Soy yo" },
    ],
    cierre: "Pero a pesar de nuestras diferencias, nos amamos. No tengo ni la mas minima idea de como, pero lo hacemos."
  },
  sub7: {
    titulo: "Sala de Juegos"
  },
  musica: {
    subtitulo: ":3",
    ocultar: "ShuShu",
    mostrar: "I love You",
    tituloIframe: "Playlist para ti mi princesa",
    spotifyUrl: CONFIG.spotifyUrlFallback
  },
  personajes: {
    eren: "Te envolveré en esa bufanda tantas veces como quieras. Ahora y siempre, tantas veces como quieras.",
    armin: "En ese instante pensé… que tal vez había nacido para momentos como ese.",
    jinx: "Siempre estoy contigo, incluso cuando estamos en mundos distintos.",
    isha: ":3",
    meliodas: "Incluso si llegaras a morir, yo cumpliría la promesa que te hice.",
    ban: "Algún día, definitivamente te haré mía.",
    tanjiro: "¡Salió cara! Escucha la voz de tu corazón… porque el corazón puede volverse tan fuerte como tú quieras.",
    shinobu: "La luna es hermosa, ¿no crees?",
    taeju: "Quiero que vivas porque crees que vivir no está tan mal...\n...y yo estaré ahí para ocuparme de cualquier cosa que te cause problemas.",
    yun: "Me gusta mi vida porque tú estás en ella… porque sé que me amas más de lo que yo me amo, y así como me amas yo también te amo.",
    sally: "No es una máscara, es una prótesis.",
    larry: "¡Qué máscara tan genial! Creo que nos vamos a llevar bien.",
    pomni: "Bueno… es posible.",
    jax: "Tengo llaves de todos lados, y has estado dejando muchas cosas sin llave.",
    deku: "Me gusta 'Deku'… porque tú me hiciste sentir que suena a '¡tú puedes!'",
    kacchan: "¡Voy a conseguir una victoria indiscutible!",
    secreto1: "No importa cuántas veces vuelva a elegir, siempre correría hacia ti.",
    secreto2: "Contigo por fin sé lo que se siente tener un lugar al cual volver."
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

  document.body.classList.remove(
    "modo-hub",
    "modo-sub1",
    "modo-sub2",
    "modo-sub3",
    "modo-sub4",
    "modo-sub5",
    "modo-sub6",
    "modo-sub7",
    "modo-secreto"
  );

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
  } else if (escena === "sub4") {
    document.body.classList.add("modo-sub4");
    if (izq) {
      izq.src = "./img/sallysub4.png";
      izq.alt = "Sally";
      izq.dataset.textoRuta = "personajes.sally";
    }
    if (der) {
      der.src = "./img/larrysub4.png";
      der.alt = "Larry";
      der.dataset.textoRuta = "personajes.larry";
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
  } else if (escena === "sub6") {
    document.body.classList.add("modo-sub6");
    if (izq) {
      izq.src = "./img/ponmisub6.png";
      izq.alt = "Pomni";
      izq.dataset.textoRuta = "personajes.pomni";
    }
    if (der) {
      der.src = "./img/jaxsub6.png";
      der.alt = "Jax";
      der.dataset.textoRuta = "personajes.jax";
    }
    } else if (escena === "sub7") {
    document.body.classList.add("modo-sub7");
    if (izq) {
      izq.src = "./img/dekusub7.png";
      izq.alt = "Deku";
      izq.dataset.textoRuta = "personajes.deku";
    }
    if (der) {
      der.src = "./img/kacchansub7.png";
      der.alt = "Kacchan";
      der.dataset.textoRuta = "personajes.kacchan";
    }
  } else if (escena === "secreto") {
    document.body.classList.add("modo-secreto");
    if (izq) {
      izq.src = "./img/secreto2.png";
      izq.alt = "Secreto 2";
      izq.dataset.textoRuta = "personajes.secreto2";
    }
    if (der) {
      der.src = "./img/secreto1.png";
      der.alt = "Secreto 1";
      der.dataset.textoRuta = "personajes.secreto1";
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

  if (hash === "#home/#eastereggs" || hash === "#home/#eastereggs/" || hash === "#eastereggs") {
    renderEasterEggs();
  } else if (hash === "#preguntas" || hash === "#sub1" || hash === "#skincare") {
    renderSub1();
  } else if (hash === "#frases-para-ti" || hash === "#frases para ti") {
    renderSub2();
  } else if (hash === "#100-razones" || hash === "#100 razones") {
    renderSub3();
  } else if (hash === "#cuponera" || hash === "#sub4") {
    renderSub4();
  } else if (hash === "#sorpresa" || hash === "#sub5") {
    renderSub5();
  } else if (hash === "#diferencias" || hash === "#sub6") {
    renderSub6();
  } else if (hash === "#juegos" || hash === "#sub7") {
    renderSub7();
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
  } else if (state.pantalla === "sub6") {
    el.textContent = t("sub6.titulo");
  } else if (state.pantalla === "sub7") {
    el.textContent = t("sub7.titulo");
  } else if (state.pantalla === "eastereggs") {
    el.textContent = window.Secretos ? window.Secretos.textoProgreso() : "Easter Eggs";
  }
}

function renderHub() {
  state.pantalla = "hub";
  aplicarEscena("hub");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();
  setStatus("");

  const badgeSub1 = window.Sub1 ? window.Sub1.obtenerBadgeHub() : "5 vs 5";
  const badgeSub4 = window.Sub4 ? window.Sub4.obtenerBadgeHub() : "14 vales";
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

        <button type="button" class="hub-btn destacado" id="btnIrSub4">
          <div class="hub-btn-top">
            <span class="hub-btn-title">${esc(t("hub.sub4Titulo"))}</span>
            <span class="hub-btn-badge cyan">${esc(badgeSub4)}</span>
          </div>
          <span class="hub-btn-desc">${esc(t("hub.sub4Desc"))}</span>
        </button>

        <button type="button" class="hub-btn destacado" id="btnIrSub6">
          <div class="hub-btn-top">
            <span class="hub-btn-title">${esc(t("hub.sub6Titulo"))}</span>
            <span class="hub-btn-badge">${esc(t("hub.sub6Badge"))}</span>
          </div>
          <span class="hub-btn-desc">${esc(t("hub.sub6Desc"))}</span>
        </button>

        <button type="button" class="hub-btn destacado" id="btnIrSub7">
          <div class="hub-btn-top">
            <span class="hub-btn-title">${esc(t("hub.sub7Titulo"))}</span>
            <span class="hub-btn-badge cyan">${esc(t("hub.sub7Badge"))}</span>
          </div>
          <span class="hub-btn-desc">${esc(t("hub.sub7Desc"))}</span>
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
  document.getElementById("btnIrSub4")?.addEventListener("click", () => navegarA("#cuponera"));
  document.getElementById("btnIrSub5")?.addEventListener("click", () => navegarA("#sorpresa"));
  document.getElementById("btnIrSub6")?.addEventListener("click", () => navegarA("#diferencias"));
  document.getElementById("btnIrSub7")?.addEventListener("click", () => navegarA("#juegos"));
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

function renderSub4() {
  state.pantalla = "sub4";
  aplicarEscena("sub4"); // Usa la estética del Hub hasta que elijas anime para Sub 4
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();
  setStatus("");

  if (window.Sub4) {
    window.Sub4.render(crearContextoModulo());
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
function renderSub6() {
  state.pantalla = "sub6";
  aplicarEscena("sub6"); // Conserva la temática del Hub (Eren y Armin)
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();
  setStatus("");

  const filas = TEXTOS.sub6.filas || [];
  const filasHtml = filas
    .map(
      (f) => `
        <div class="sub6-row">
          <div class="sub6-cell tu">${parrafoHtml(f.tu)}</div>
          <div class="sub6-cell yo">${parrafoHtml(f.yo)}</div>
        </div>
      `
    )
    .join("");

  const card = document.getElementById("mainCard");
  card.innerHTML = `
    <div class="card-progress-track">
      <div class="card-progress-fill" style="width:100%"></div>
    </div>
    <div class="card-anim">
      ${botonVolverHomeHtml()}
      <span class="card-badge">${esc(t("sub6.badge"))}</span>
      <h2 class="card-title">${esc(t("sub6.titulo"))}</h2>
      <p class="card-parrafo">${parrafoHtml(t("sub6.intro"))}</p>

      <div class="sub6-board">
        <div class="sub6-cols-head">
          <div class="sub6-col-title tu">${esc(t("sub6.colTu"))}</div>
          <div class="sub6-col-title yo">${esc(t("sub6.colYo"))}</div>
        </div>
        <div class="sub6-rows">
          ${filasHtml}
        </div>
        <div class="sub6-footer-box">
          <p class="sub6-footer-text">${parrafoHtml(t("sub6.cierre"))}</p>
        </div>
      </div>

      <button type="button" id="btnSub6Home" class="secondary" style="width:100%;margin-top:10px;">
        ${esc(t("hub.volver"))}
      </button>
    </div>
  `;

  vincularBotonVolverHome();
  document.getElementById("btnSub6Home")?.addEventListener("click", () => navegarA("#home"));
}

function renderSub7() {
  state.pantalla = "sub7";
  aplicarEscena("sub7");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();
  setStatus("");

  if (window.Sub7) {
    window.Sub7.render(crearContextoModulo());
  }
}
function renderEasterEggs() {
  state.pantalla = "eastereggs";
  const desbloqueado = window.Secretos ? window.Secretos.estaDesbloqueado() : false;
  aplicarEscena(desbloqueado ? "secreto" : "hub");
  document.body.classList.remove("final-iluminado");
  actualizarProgreso();
  setStatus("");

  if (window.Secretos) {
    window.Secretos.renderPantalla(crearContextoModulo());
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

  const cambiarPaginaManteniendoScroll = (nuevaPagina) => {
    const yActual = window.scrollY;
    const vaAImagen = nuevaPagina <= total;

    if (vaAImagen) {
      card.style.minHeight = `${card.offsetHeight}px`;
    }

    state.sub3Pagina = nuevaPagina;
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
  };

  document.getElementById("btnSub3Modo")?.addEventListener("click", () => {
    state.sub3Cascada = !state.sub3Cascada;
    renderSub3();
  });

  document.getElementById("btnSub3Ant")?.addEventListener("click", () => {
    if (state.sub3Pagina > 1) {
      cambiarPaginaManteniendoScroll(state.sub3Pagina - 1);
    }
  });

  document.getElementById("btnSub3Sig")?.addEventListener("click", () => {
    if (state.sub3Pagina < totalConFinal) {
      cambiarPaginaManteniendoScroll(state.sub3Pagina + 1);
    } else {
      navegarA("#home");
    }
  });

  document.getElementById("btnSub3Arriba")?.addEventListener("click", () => subirALaTarjeta());
  document.getElementById("btnSub3Home")?.addEventListener("click", () => navegarA("#home"));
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

  const ctx = crearContextoModulo();
  await Promise.all([
    window.Sub1 ? window.Sub1.cargarDatos(ctx, true) : Promise.resolve(),
    window.Sub4 ? window.Sub4.cargarDatos(ctx, true) : Promise.resolve()
  ]);

  if (state.pantalla === "hub") renderHub();
  else if (state.pantalla === "sub1") renderSub1();
  else if (state.pantalla === "sub4") renderSub4();
}

document.addEventListener("DOMContentLoaded", init);