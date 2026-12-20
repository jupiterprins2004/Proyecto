// INGEX NOVATECH — Guía sencilla de agricultura y seguimiento en campo

const GUIAS_PLAGAS = [
  {
    id: "gusano_blanco",
    sintoma: "tuberculo",
    color: "dorado",
    etiqueta: "Muy frecuente en Nariño",
    titulo: "Gusano blanco de la papa",
    comoVer: "Las larvas abren galerías por dentro de la papa y dejan excremento. Los adultos se esconden de día bajo terrones y de noche muerden las hojas en forma de medialuna; en Nariño salen con más fuerza en marzo–abril y octubre–noviembre desde los bordes del lote.",
    queHacer: "Hacer aporque alto, cosechar a tiempo sin dejar papas enterradas, recoger residuos de cosecha, sembrar semilla sana o certificada y guardar semilla en silos de luz difusa con zanjas de cal o ceniza."
  },
  {
    id: "polilla",
    sintoma: "tuberculo",
    color: "dorado",
    etiqueta: "Más común en verano",
    titulo: "Polilla guatemalteca",
    comoVer: "Polillas pequeñas al atardecer, grietas en la tierra seca y galerías de extremo a extremo dentro de la papa que favorecen la pudrición.",
    queHacer: "Mantener el surco con aporque alto para sellar grietas cuando deja de llover, descartar papas dañadas de cosecha, usar trampas con feromonas sexuales y proteger la semilla con bioinsumos como baculovirus."
  },
  {
    id: "punta_morada",
    sintoma: "amarillas",
    color: "rosa",
    etiqueta: "Alerta fitosanitaria en Nariño",
    titulo: "Punta morada de la papa",
    comoVer: "Brotes nuevos con color morado o amarillento, hojas enrolladas hacia arriba y presencia de insectos muy pequeños y saltadores (paratrioza) en el envés de las hojas.",
    queHacer: "Revisar el envés de las hojas cada semana empezando por los bordes, usar semilla sana o certificada y mantener limpios los alrededores de malezas donde se refugia el insecto."
  },
  {
    id: "minador",
    sintoma: "hojas",
    color: "azul",
    etiqueta: "Daño en hojas",
    titulo: "Minador de la hoja",
    comoVer: "Caminos o rayitas claras dibujadas dentro de las hojas verdes y pequeños puntos de picadura en el follaje.",
    queHacer: "Revisar primero los bordes del cultivo y luego el centro semana a semana para detectar a tiempo si el daño avanza rápido en las matas."
  },
  {
    id: "amarilla",
    sintoma: "amarillas",
    color: "rosa",
    etiqueta: "Cuidado con la semilla",
    titulo: "Matas amarillas y virosis",
    comoVer: "Matas más pequeñas, hojas amarillas o enrolladas mientras las vecinas siguen verdes y fuertes; suele dejar cosecha desigual.",
    queHacer: "Contra virus no es efectivo el control químico directo. La base es usar semilla sana o certificada, controlar pulgones y arrancar las matas amarillas sin guardar su papa para semilla."
  },
  {
    id: "gota",
    sintoma: "humedad",
    color: "verde",
    etiqueta: "Más común con lluvia y neblina",
    titulo: "Gota o tizón tardío",
    comoVer: "Manchas irregulares de color café claro a oscuro con borde amarillento en las hojas que avanzan rápido tras varios días de lluvia y frío.",
    queHacer: "Recorrer el lote temprano después de semanas húmedas, evitar que se empoce el agua entre surcos, usar semilla certificada y preferir variedades tolerantes."
  },
  {
    id: "sarna_polvosa",
    sintoma: "tuberculo",
    color: "verde",
    etiqueta: "Afecta piel y raíces",
    titulo: "Sarna polvosa",
    comoVer: "Pústulas o ampollas pequeñas (de 0,5 a 2 mm) en la piel de la papa y bolitas o agallas en las raíces, visibles al momento de cosechar.",
    queHacer: "No tiene control químico efectivo. Lo más importante es usar semilla sana o certificada, rotar el terreno con pasto y evitar repetir papa en lotes contaminados."
  }
];

const EJEMPLOS_LOTES = {
  lote1: {
    titulo: "Ejemplo 1 — Lote 1 (Variedad Superior)",
    subtitulo: "Cultivo en etapa de floración, sembrado el mismo día en terreno que antes descansó en pasto por más de 10 años.",
    resumen: [
      { etiqueta: "Extensión", valor: "20 m × 100 m (mapa: 2.694,81 m²)" },
      { etiqueta: "Variedad", valor: "Superior" },
      { etiqueta: "Siembra y cosecha", valor: "16 sep 2026 · Sale aprox. en marzo" },
      { etiqueta: "Agua", valor: "Solo lluvia (buena humedad)" }
    ],
    preguntas: [
      {
        pregunta: "Historia del terreno",
        respuesta: "Antes de esta siembra hubo un cultivo de papa; previo a eso, el terreno estuvo en pasto por más de 10 años sin sembrar."
      },
      {
        pregunta: "Clima y estado del cultivo",
        respuesta: "No han caído heladas y las lluvias han mantenido buena humedad. El cultivo se encuentra en floración y creció parejo sin anomalías."
      },
      {
        pregunta: "Plagas y manejo reciente",
        respuesta: "Al inicio (en verano) hubo presencia de polilla guatemalteca, ya controlada y disminuida con las lluvias. Se realizó fumigación 8 días antes del registro."
      },
      {
        pregunta: "Qué busca aprender",
        respuesta: "Conocer mejor las distintas enfermedades y tipos de plagas de la papa, y mejorar la calidad de la semilla según la variedad para aumentar la producción."
      }
    ],
    fotos: [
      { src: "img/mapa_lote1_medido.jpg", cap: "Lote 1 — Medición en mapa (superficie 2.694,81 m², perímetro 252,42 m)" },
      { src: "img/mapa_lote1_vista.jpg", cap: "Lote 1 — Vista aérea general del predio" }
    ]
  },
  lote2: {
    titulo: "Ejemplo 2 — Lote 2 (Vereda Cristo Centro)",
    subtitulo: "Cultivo familiar manejado por su dueño, con variedades Capira y Superior, expuesto a verano y heladas.",
    resumen: [
      { etiqueta: "Extensión", valor: "Casi ½ ha (2 cuadros: 4.016,62 m²)" },
      { etiqueta: "Variedades", valor: "Capira y Superior" },
      { etiqueta: "Edad y cosecha", valor: "3 meses · Sale aprox. en marzo" },
      { etiqueta: "Agua", valor: "Solo lluvia (sin riego ni motobomba)" }
    ],
    preguntas: [
      {
        pregunta: "Clima, agua y heladas",
        respuesta: "Depende únicamente de la lluvia porque no cuenta con motobomba y las quebradas quedan lejos. Las heladas y sequías merman la producción en época seca."
      },
      {
        pregunta: "Plagas y uniformidad de cosecha",
        respuesta: "Se ha presentado minador de la hoja. La producción no sale pareja (de 10 bultos sembrados sale papa gruesa, pareja y pequeña o mura) y aparecen matas amarillas."
      },
      {
        pregunta: "Selección de semilla y labores",
        respuesta: "Arranca las matas amarillas y no las guarda para semilla. Aplica Nutrimón Triple 15 en siembra, 13-26-6 en reabone (proporción 1:1 para conservar humedad) y fumiga cada 8 a 10 días como máximo."
      },
      {
        pregunta: "Qué busca aprender",
        respuesta: "Orientación clara sobre enfermedades y cuidado del cultivo para lograr matas más sanas y una cosecha más pareja."
      }
    ],
    fotos: [
      { src: "img/foto_lote2_cultivo.jpg", cap: "Lote 2 — Surcos y follaje del cultivo de papa" },
      { src: "img/foto_lote2_campo.jpg", cap: "Lote 2 — Vista general del lote en campo" },
      { src: "img/mapa_lote2_a.jpg", cap: "Lote 2 — Cuadro superior medido en mapa (1.549,80 m², perímetro 176,56 m)" },
      { src: "img/mapa_lote2_b.jpg", cap: "Lote 2 — Cuadro contiguo medido en mapa (2.466,82 m², perímetro 205,70 m)" }
    ]
  }
};

const CHECKLIST_SEMILLA = [
  "Escoger semilla de matas que crecieron verdes, sanas y parejas (nunca de matas amarillas).",
  "Revisar que las papas de semilla tengan tamaño parejo y estén firmes, sin huecos ni pudrición.",
  "Dejar que los brotes sean cortos y fuertes antes de sembrar (evitar brotes largos y débiles).",
  "Rotar el terreno cuando sea posible: alternar papa con pasto u otro cultivo ayuda a descansar el suelo."
];

// Datos reales 2026 procesados con Sentinel-2 sobre la zona de Muellamues
const SERIE_2026 = [
  { mes: "Ene", ndvi: 0.667, ndmi: 0.299 },
  { mes: "Feb", ndvi: 0.605, ndmi: 0.305 },
  { mes: "Mar", ndvi: 0.703, ndmi: 0.265 },
  { mes: "Abr", ndvi: 0.711, ndmi: 0.265 },
  { mes: "May", ndvi: 0.650, ndmi: 0.283 },
  { mes: "Jun", ndvi: 0.654, ndmi: 0.235 },
  { mes: "Jul", ndvi: 0.658, ndmi: 0.232 },
  { mes: "Ago", ndvi: 0.355, ndmi: 0.214 },
  { mes: "Sep", ndvi: 0.401, ndmi: 0.086 },
  { mes: "Oct", ndvi: 0.519, ndmi: 0.090 },
  { mes: "Nov", ndvi: 0.554, ndmi: 0.131 },
  { mes: "Dic", ndvi: 0.544, ndmi: 0.249 }
];

const MAPAS_ZONA = {
  ndvi: {
    izq: "img/ndvi_verano.jpg",
    der: "img/ndvi_lluvias.jpg",
    min: "Menos follaje verde",
    max: "Más follaje verde",
    grad: "grad-ndvi"
  },
  ndmi: {
    izq: "img/ndmi_verano.jpg",
    der: "img/ndmi_lluvias.jpg",
    min: "Terreno más seco",
    max: "Terreno más húmedo",
    grad: "grad-ndmi"
  }
};

const STORAGE_CUADERNO = "ingex_novatech_cuaderno_v1";
let notas = [];
let filtroPlagas = "todos";
let loteActivo = "lote1";
let epocaGauge = "lluvias";

function mostrarToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("visible");
  clearTimeout(mostrarToast._t);
  mostrarToast._t = setTimeout(() => el.classList.remove("visible"), 2500);
}

function escapar(t) {
  return String(t)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cargarNotas() {
  try {
    const raw = localStorage.getItem(STORAGE_CUADERNO);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) notas = arr;
    }
  } catch (e) {
    notas = [];
  }
}

function guardarNotas() {
  try {
    localStorage.setItem(STORAGE_CUADERNO, JSON.stringify(notas));
  } catch (e) {}
}

// Navegacion principal
function irSeccion(id) {
  document.querySelectorAll(".seccion").forEach((s) => {
    s.classList.toggle("activa", s.id === id);
  });
  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("activo", b.dataset.sec === id);
  });
  if (id === "territorio") {
    sincronizarComparador();
    dibujarGraficaAnual("canvasAnualGrande", 780, 270);
  }
}

// Medidor circular de Inicio (Humedad real del territorio: Sep vs Dic)
function actualizarGauge(epoca) {
  epocaGauge = epoca;
  document.querySelectorAll("[data-epoca]").forEach((b) => {
    b.classList.toggle("activo", b.dataset.epoca === epoca);
  });

  const datos =
    epoca === "lluvias"
      ? {
          pct: 68,
          texto: "Buena humedad",
          detalle: "En diciembre (lluvias) el índice de humedad subió a 0,25. Menos riesgo de polilla, pero conviene vigilar manchas en hojas."
        }
      : {
          pct: 24,
          texto: "Época seca",
          detalle: "En septiembre (verano) la humedad bajó a 0,09. Es cuando más conviene cuidar el aporque y vigilar polilla o falta de agua."
        };

  const circ = 2 * Math.PI * 68;
  const offset = circ * (1 - datos.pct / 100);
  const arco = document.getElementById("arcoGauge");
  if (arco) {
    arco.style.strokeDasharray = `${circ}`;
    arco.style.strokeDashoffset = `${offset}`;
  }
  document.getElementById("gaugePorcentaje").textContent = datos.pct + "%";
  document.getElementById("gaugeEstado").textContent = datos.texto;
  document.getElementById("gaugeDetalle").textContent = datos.detalle;
}

// Plagas y enfermedades
function renderPlagas() {
  const cont = document.getElementById("gridPlagas");
  const lista =
    filtroPlagas === "todos"
      ? GUIAS_PLAGAS
      : GUIAS_PLAGAS.filter((g) => g.sintoma === filtroPlagas);

  cont.innerHTML = lista
    .map(
      (g) => `
      <article class="card-guia ${g.color}">
        <span class="tag">${escapar(g.etiqueta)}</span>
        <h3 style="margin:2px 0 6px;">${escapar(g.titulo)}</h3>
        <ul>
          <li><strong>Cómo se nota:</strong> ${escapar(g.comoVer)}</li>
          <li><strong>Qué ayuda en campo:</strong> ${escapar(g.queHacer)}</li>
        </ul>
      </article>`
    )
    .join("");
}

// Ejemplos reales (Lote 1 y Lote 2)
function abrirModalImagen(src, cap) {
  const modal = document.getElementById("modalImagen");
  const img = document.getElementById("modalImgEl");
  const txt = document.getElementById("modalCaption");
  if (!modal || !img || !txt) return;
  img.src = src;
  img.alt = cap;
  txt.textContent = cap;
  modal.classList.add("abierto");
  modal.setAttribute("aria-hidden", "false");
}

function cerrarModalImagen() {
  const modal = document.getElementById("modalImagen");
  if (!modal) return;
  modal.classList.remove("abierto");
  modal.setAttribute("aria-hidden", "true");
}

function renderEjemplo(clave) {
  loteActivo = clave;
  const data = EJEMPLOS_LOTES[clave];
  const cont = document.getElementById("contenedorEjemplo");
  if (!data || !cont) return;

  document.querySelectorAll("[data-lote]").forEach((b) => {
    b.classList.toggle("activo", b.dataset.lote === clave);
  });

  const pills = data.resumen
    .map(
      (r) => `
      <div class="dato-pill">
        <small>${escapar(r.etiqueta)}</small>
        <strong>${escapar(r.valor)}</strong>
      </div>`
    )
    .join("");

  const qas = data.preguntas
    .map(
      (q) => `
      <div class="qa-item">
        <strong>${escapar(q.pregunta)}</strong>
        <p>${escapar(q.respuesta)}</p>
      </div>`
    )
    .join("");

  const fotos = data.fotos
    .map(
      (f, idx) => `
      <button type="button" class="foto-card" data-foto-idx="${idx}">
        <img src="${f.src}" alt="${escapar(f.cap)}">
        <span>🔍 ${escapar(f.cap)}</span>
      </button>`
    )
    .join("");

  cont.innerHTML = `
    <div class="ficha-lote">
      <div class="card">
        <h3>${escapar(data.titulo)}</h3>
        <p class="subtexto">${escapar(data.subtitulo)}</p>
        <div class="lote-resumen-grid">${pills}</div>
        <div class="lista-qa">${qas}</div>
      </div>
      <div class="card">
        <h3>📷 Fotos y mapas de este lote</h3>
        <p class="subtexto">Toca cualquier imagen para verla en pantalla completa.</p>
        <div class="galeria-lote">${fotos}</div>
      </div>
    </div>
  `;

  cont.querySelectorAll("[data-foto-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const f = data.fotos[Number(btn.dataset.fotoIdx)];
      if (f) abrirModalImagen(f.src, f.cap);
    });
  });
}

// Checklist semilla
function renderChecklistSemilla() {
  const cont = document.getElementById("listaSemillaCheck");
  cont.innerHTML = CHECKLIST_SEMILLA.map(
    (txt, i) => `
    <label class="checklist-item">
      <input type="checkbox" data-chk="${i}">
      <span>${escapar(txt)}</span>
    </label>`
  ).join("");

  cont.querySelectorAll("input[type='checkbox']").forEach((cb) => {
    cb.addEventListener("change", () => {
      const marcados = cont.querySelectorAll("input:checked").length;
      document.getElementById("progresoSemilla").textContent =
        marcados === CHECKLIST_SEMILLA.length
          ? "¡Excelente! Revisaste los 4 puntos clave para una buena semilla."
          : `Llevas ${marcados} de ${CHECKLIST_SEMILLA.length} pasos revisados.`;
    });
  });
}

// Comparador satelital
function cambiarIndiceMapa(ind) {
  const cfg = MAPAS_ZONA[ind];
  if (!cfg) return;
  document.getElementById("imgMapaIzq").src = cfg.izq;
  document.getElementById("imgMapaDer").src = cfg.der;
  document.getElementById("leyMin").textContent = cfg.min;
  document.getElementById("leyMax").textContent = cfg.max;
  const g = document.getElementById("leyGrad");
  g.classList.remove("grad-ndvi", "grad-ndmi");
  g.classList.add(cfg.grad);
  sincronizarComparador();
}

function sincronizarComparador() {
  const wrap = document.getElementById("compWrap");
  const imgIzq = document.getElementById("imgMapaIzq");
  const over = document.getElementById("compOverlay");
  const slider = document.getElementById("sliderMapa");
  if (!wrap || !imgIzq || !over || !slider) return;
  if (wrap.clientWidth > 0) imgIzq.style.width = wrap.clientWidth + "px";
  over.style.width = slider.value + "%";
}

// Grafica anual (mini derecha + grande en Clima)
function dibujarGraficaAnual(canvasId, ancho, alto) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  canvas.width = ancho;
  canvas.height = alto;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, ancho, alto);

  const esMini = ancho < 400;
  const padL = esMini ? 24 : 46;
  const padR = esMini ? 10 : 20;
  const padT = esMini ? 24 : 32;
  const padB = esMini ? 26 : 36;
  const plotW = ancho - padL - padR;
  const plotH = alto - padT - padB;
  const yMax = 0.85;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, ancho, alto);

  const xAt = (i) => padL + (i / (SERIE_2026.length - 1)) * plotW;
  const yAt = (v) => padT + plotH - (v / yMax) * plotH;

  ctx.strokeStyle = "#eceff7";
  ctx.lineWidth = 1;
  for (let v = 0; v <= 0.8; v += 0.2) {
    const y = yAt(v);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(ancho - padR, y);
    ctx.stroke();
    if (!esMini) {
      ctx.fillStyle = "#5a647a";
      ctx.font = "11px sans-serif";
      ctx.fillText(v.toFixed(1), 10, y + 4);
    }
  }

  ctx.beginPath();
  ctx.moveTo(xAt(0), yAt(0));
  SERIE_2026.forEach((d, i) => ctx.lineTo(xAt(i), yAt(d.ndmi)));
  ctx.lineTo(xAt(SERIE_2026.length - 1), yAt(0));
  ctx.closePath();
  ctx.fillStyle = "rgba(52, 160, 245, 0.16)";
  ctx.fill();

  function linea(clave, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = esMini ? 2 : 2.8;
    ctx.beginPath();
    SERIE_2026.forEach((d, i) => {
      const x = xAt(i), y = yAt(d[clave]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    SERIE_2026.forEach((d, i) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(xAt(i), yAt(d[clave]), esMini ? 2.5 : 4, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  linea("ndvi", "#1f8a5b");
  linea("ndmi", "#34a0f5");

  ctx.fillStyle = "#5a647a";
  ctx.font = esMini ? "9px sans-serif" : "11px sans-serif";
  SERIE_2026.forEach((d, i) => {
    if (esMini && i % 2 !== 0) return;
    ctx.fillText(d.mes, xAt(i) - 9, alto - 10);
  });

  ctx.fillStyle = "#1f8a5b";
  ctx.fillRect(padL, 8, 10, 8);
  ctx.fillStyle = "#1e2433";
  ctx.font = esMini ? "bold 10px sans-serif" : "bold 12px sans-serif";
  ctx.fillText("Verdor", padL + 14, 16);

  ctx.fillStyle = "#34a0f5";
  ctx.fillRect(padL + (esMini ? 68 : 95), 8, 10, 8);
  ctx.fillStyle = "#1e2433";
  ctx.fillText("Humedad", padL + (esMini ? 82 : 110), 16);
}

// Cuaderno de campo
function renderNotas() {
  const cont = document.getElementById("listaNotas");
  if (notas.length === 0) {
    cont.innerHTML =
      '<p class="subtexto" style="text-align:center; padding:14px; background:#f8f9fd; border-radius:12px;">Aún no tienes apuntes guardados. Escribe arriba lo que viste en tu cultivo.</p>';
    return;
  }
  cont.innerHTML = notas
    .map(
      (n) => `
      <div class="nota-item">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:4px;">
          <div>
            <span class="tag">${escapar(n.estado)}</span>
            <strong style="font-size:0.9rem;">${escapar(n.lugar)}</strong>
            <small style="color:#5a647a; margin-left:6px;">${escapar(n.fecha)}</small>
          </div>
          <button type="button" class="btn-borrar" data-del="${n.id}">Borrar</button>
        </div>
        <p style="margin:4px 0 0; font-size:0.92rem;">${escapar(n.texto)}</p>
      </div>`
    )
    .join("");

  cont.querySelectorAll("[data-del]").forEach((btn) => {
    btn.addEventListener("click", () => {
      notas = notas.filter((x) => x.id !== btn.dataset.del);
      guardarNotas();
      renderNotas();
      mostrarToast("Apunte eliminado");
    });
  });
}

// Buscador simple
function buscarTemas(texto) {
  const q = texto.trim().toLowerCase();
  const panel = document.getElementById("panelBusqueda");
  const cont = document.getElementById("resultadosBusqueda");

  if (q.length < 2) {
    panel.classList.remove("visible");
    return;
  }

  const indices = [
    { kw: "gusano blanco premnotrypes galerias larvas papa", label: "Ver guía: Gusano blanco", sec: "plagas", f: "tuberculo", lote: null },
    { kw: "polilla guatemalteca verano huecos grietas", label: "Ver guía: Polilla guatemalteca", sec: "plagas", f: "tuberculo", lote: null },
    { kw: "punta morada paratrioza bactericera brotes", label: "Ver guía: Punta morada", sec: "plagas", f: "amarillas", lote: null },
    { kw: "minador hojas caminos rayas", label: "Ver guía: Minador de la hoja", sec: "plagas", f: "hojas", lote: null },
    { kw: "amarilla amarillas virosis virus pulgon", label: "Ver guía: Matas amarillas y virosis", sec: "plagas", f: "amarillas", lote: null },
    { kw: "gota tizon manchas lluvia neblina", label: "Ver guía: Gota o tizón tardío", sec: "plagas", f: "humedad", lote: null },
    { kw: "sarna polvosa pustulas ampollas raices", label: "Ver guía: Sarna polvosa", sec: "plagas", f: "tuberculo", lote: null },
    { kw: "semilla rotacion pasto suelo helada heladas agua", label: "Ir a: Semilla, suelo y heladas", sec: "semilla", f: null, lote: null },
    { kw: "satelite mapa ndvi ndmi verano lluvias clima nubes", label: "Ir a: Clima y satélite", sec: "territorio", f: null, lote: null },
    { kw: "ejemplo ejemplos lote 1 superior floracion", label: "Ver Ejemplo 1 (Lote 1)", sec: "ejemplos", f: null, lote: "lote1" },
    { kw: "ejemplo ejemplos lote 2 capira cristo centro abono", label: "Ver Ejemplo 2 (Lote 2)", sec: "ejemplos", f: null, lote: "lote2" },
    { kw: "cuaderno anotar visita registro nota", label: "Ir a: Mi cuaderno de campo", sec: "cuaderno", f: null, lote: null }
  ];

  const hits = indices.filter((item) => item.kw.includes(q) || item.label.toLowerCase().includes(q));
  panel.classList.add("visible");

  if (hits.length === 0) {
    cont.innerHTML = '<span style="font-size:0.88rem; color:#5a647a;">No encontré ese tema exacto. Prueba con: gusano blanco, polilla, punta morada, semilla, lluvia o ejemplos.</span>';
    return;
  }

  cont.innerHTML = hits
    .map(
      (h, i) =>
        `<button type="button" class="btn-mini activo" data-hit="${i}">${escapar(h.label)}</button>`
    )
    .join("");

  cont.querySelectorAll("[data-hit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const h = hits[Number(btn.dataset.hit)];
      if (h.f) {
        filtroPlagas = h.f;
        document.querySelectorAll("[data-sintoma]").forEach((b) =>
          b.classList.toggle("activo", b.dataset.sintoma === h.f)
        );
        renderPlagas();
      }
      if (h.lote) {
        renderEjemplo(h.lote);
      }
      irSeccion(h.sec);
      panel.classList.remove("visible");
    });
  });
}

// Inicializacion
document.addEventListener("DOMContentLoaded", () => {
  const hoy = new Date();
  const fStr = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;
  document.getElementById("fechaNota").value = fStr;

  // Sidebar + accesos rapidos
  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.addEventListener("click", () => irSeccion(b.dataset.sec));
  });
  document.querySelectorAll("[data-ir]").forEach((b) => {
    b.addEventListener("click", () => irSeccion(b.dataset.ir));
  });

  // Barra de ayuda desplegable
  const barraAyuda = document.getElementById("barraAyuda");
  document.getElementById("btnToggleAyuda").addEventListener("click", () => {
    barraAyuda.classList.toggle("abierta");
  });
  document.getElementById("btnCerrarAyuda").addEventListener("click", () => {
    barraAyuda.classList.remove("abierta");
  });

  // Boton letra grande
  document.getElementById("btnLetraGrande").addEventListener("click", (e) => {
    document.body.classList.toggle("letra-grande");
    const activo = document.body.classList.contains("letra-grande");
    e.currentTarget.textContent = activo ? "A- Letra normal" : "A+ Letra grande";
  });

  // Buscador
  document.getElementById("inputBuscar").addEventListener("input", (e) => {
    buscarTemas(e.target.value);
  });

  // Medidor circular Inicio
  document.querySelectorAll("[data-epoca]").forEach((b) => {
    b.addEventListener("click", () => actualizarGauge(b.dataset.epoca));
  });

  // Filtros plagas
  document.querySelectorAll("[data-sintoma]").forEach((b) => {
    b.addEventListener("click", () => {
      filtroPlagas = b.dataset.sintoma;
      document.querySelectorAll("[data-sintoma]").forEach((x) => x.classList.toggle("activo", x === b));
      renderPlagas();
    });
  });

  // Selector de Ejemplos (Lote 1 / Lote 2)
  document.querySelectorAll("[data-lote]").forEach((b) => {
    b.addEventListener("click", () => renderEjemplo(b.dataset.lote));
  });

  // Modal de imagen
  const modal = document.getElementById("modalImagen");
  document.getElementById("btnCerrarModal").addEventListener("click", cerrarModalImagen);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) cerrarModalImagen();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModalImagen();
  });

  // Comparador satelital
  document.querySelectorAll("[data-mapa-ind]").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("[data-mapa-ind]").forEach((x) => x.classList.toggle("activo", x === b));
      cambiarIndiceMapa(b.dataset.mapaInd);
    });
  });
  document.getElementById("sliderMapa").addEventListener("input", sincronizarComparador);
  window.addEventListener("resize", sincronizarComparador);

  // Cuaderno
  cargarNotas();
  renderNotas();

  document.getElementById("formCuaderno").addEventListener("submit", (e) => {
    e.preventDefault();
    const fecha = document.getElementById("fechaNota").value;
    const lugar = document.getElementById("lugarNota").value.trim() || "Mi cultivo";
    const estado = document.getElementById("estadoNota").value;
    const texto = document.getElementById("textoNota").value.trim();
    if (!texto) {
      mostrarToast("Escribe una nota corta antes de guardar.");
      return;
    }
    notas.unshift({ id: "n_" + Date.now(), fecha, lugar, estado, texto });
    guardarNotas();
    renderNotas();
    document.getElementById("textoNota").value = "";
    mostrarToast("Apunte guardado");
  });

  document.getElementById("btnBajarCSV").addEventListener("click", () => {
    if (notas.length === 0) {
      mostrarToast("Todavía no hay apuntes para descargar.");
      return;
    }
    const filas = notas.map((n) =>
      [n.fecha, n.lugar, n.estado, n.texto]
        .map((c) => '"' + String(c).replace(/"/g, '""') + '"')
        .join(",")
    );
    const blob = new Blob(["\uFEFFfecha,lugar,estado,observacion\n" + filas.join("\n")], {
      type: "text/csv;charset=utf-8;"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "cuaderno_ingex_novatech.csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    mostrarToast("Cuaderno descargado en CSV");
  });

  // Render inicial
  actualizarGauge("lluvias");
  renderPlagas();
  renderEjemplo("lote1");
  renderChecklistSemilla();
  dibujarGraficaAnual("canvasMini", 260, 130);
});
