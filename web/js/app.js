
/* =========================================================
   CANOPY IMPACT - SIG ARBOLADO BUCARAMANGA
   Universidad del Valle - EICG
   Raster LST: GeoTIFF Float64 en EPSG:9377
   Visualización y consulta en Leaflet mediante Proj4js
   Integración PostgreSQL: historial de búsquedas y escenarios
   ========================================================= */

/* ========== IDIOMAS (10) ========== */

const LANGS = [
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
  { code: "pt", label: "Português" },
  { code: "fr", label: "Français" },
  { code: "zh", label: "中文" },
  { code: "hi", label: "हिन्दी" },
  { code: "ar", label: "العربية" },
  { code: "ru", label: "Русский" },
  { code: "de", label: "Deutsch" },
  { code: "ja", label: "日本語" }
];

const I18N = {
  es: {
    login_title: "Canopy Impact",
    login_sub: "Simulación espacial del impacto por remoción de arbolado",
    tab_login: "Iniciar sesión",
    tab_register: "Crear cuenta",
    user: "Usuario o correo",
    pass: "Contraseña",
    pass2: "Repetir contraseña",
    name: "Nombre",
    enter: "Entrar",
    create: "Crear cuenta",
    guest: "Entrar como invitado",
    err_empty: "Completa todos los campos.",
    err_pass_match: "Las contraseñas no coinciden.",
    err_exists: "Ese usuario ya existe.",
    err_short: "Mínimo 4 caracteres.",
    ok_register: "Cuenta creada. Ya puedes iniciar sesión.",
    err_login: "Usuario o contraseña incorrectos.",
    gate_foot: "Universidad del Valle · EICG · Diseño de SIG 2026",
    app_title: "SIG Arbolado Bucaramanga",
    app_sub: "Buffer · antes/después · cobertura de copa",
    help: "Guía",
    logout: "Salir",
    street: "Calle 3D",
    about_title: "Qué hace este sistema",
    about_text: "Simula el impacto de remover árboles en un área de obra con cobertura de copa (proxy de sombra).",
    lang_title: "Idioma",
    basemap_title: "Mapa base",
    basemap_label: "Fondo",
    buffer_title: "Buffer",
    buffer_hint: "Clic en el mapa = centro de obra.",
    radius: "Radio",
    meters: "metros",
    hectares: "hectáreas",
    center: "Centro (WGS84)",
    find_trees: "Buscar árboles",
    clear: "Limpiar",
    select_title: "Árboles a talar",
    select_all: "Todos",
    select_none: "Ninguno",
    stats_title: "Antes / Después",
    before: "Antes",
    after: "Después",
    thermal_title: "LST (temperatura)",
    thermal_hint: "Temperatura superficial del suelo en grados Celsius.",
    layer_lst: "Mostrar LST",
    lst_on: "LST: activa · temperatura en °C",
    lst_off: "LST: apagada",
    lst_loading: "Cargando raster térmico...",
    lst_error: "No se pudo cargar el GeoTIFF. Revisa la ruta del archivo.",
    lst_legend: "Temperatura superficial (°C)",
    lst_click: "Haz clic sobre el raster para consultar la temperatura.",
    lst_outside: "El punto está fuera de la cobertura del raster.",
    lst_nodata: "No hay dato de temperatura en este píxel.",
    lst_value: "Temperatura superficial",
    chart_title: "Gráfico de copa",
    rank_title: "Ranking",
    layers_title: "Capas",
    layer_trees: "Arbolado",
    layer_buffer: "Buffer",
    export_title: "Exportar",
    download: "Descargar",
    footer: "Censo Bucaramanga 2018 · Univalle",
    skip: "Saltar",
    prev: "Anterior",
    next: "Siguiente",
    done: "Listo",
    no_trees: "No hay árboles en el buffer",
    need_center: "Define el centro en el mapa.",
    bad_radius: "Radio inválido.",
    no_trees_export: "Sin árboles en el buffer.",
    need_chart: "Analiza un área primero.",
    marked: "A talar",
    kept: "Se conserva",
    chart_label: "Área de copa (m²)",
    tour: [
      { el: null, title: "Este SIG", text: "Mide el impacto de talar árboles: cobertura de copa antes y después." },
      { el: "basemap", title: "Mapa base", text: "Cambia calles, satélite o topo." },
      { el: "buffer", title: "Buffer", text: "Centro con clic + radio en m o ha." },
      { el: "btn-buffer", title: "Buscar", text: "Lista árboles dentro del área." },
      { el: "tree-list", title: "Selección", text: "Naranja = talar; verde = conservar." },
      { el: "stats", title: "Antes/después", text: "Árboles y m² de copa." },
      { el: "chart", title: "Gráfico", text: "Comparación visual." },
      { el: "export", title: "Exportar", text: "CSV, GeoJSON o capturas." }
    ]
  },

  en: {
    login_title: "Canopy Impact",
    login_sub: "Spatial simulation of tree-removal impacts",
    tab_login: "Sign in",
    tab_register: "Create account",
    user: "Username or email",
    pass: "Password",
    pass2: "Confirm password",
    name: "Name",
    enter: "Sign in",
    create: "Create account",
    guest: "Continue as guest",
    err_empty: "Fill in all fields.",
    err_pass_match: "Passwords do not match.",
    err_exists: "User already exists.",
    err_short: "Min. 4 characters.",
    ok_register: "Account created. You can sign in.",
    err_login: "Incorrect username or password.",
    gate_foot: "Universidad del Valle · EICG · GIS Design 2026",
    app_title: "Bucaramanga Tree GIS",
    app_sub: "Buffer · before/after · canopy cover",
    help: "Guide",
    logout: "Sign out",
    street: "Street 3D",
    about_title: "What this system does",
    about_text: "Simulates tree removal impacts using canopy cover as a shade proxy.",
    lang_title: "Language",
    basemap_title: "Basemap",
    basemap_label: "Background",
    buffer_title: "Buffer",
    buffer_hint: "Click map = worksite center.",
    radius: "Radius",
    meters: "meters",
    hectares: "hectares",
    center: "Center (WGS84)",
    find_trees: "Find trees",
    clear: "Clear",
    select_title: "Trees to remove",
    select_all: "All",
    select_none: "None",
    stats_title: "Before / After",
    before: "Before",
    after: "After",
    thermal_title: "LST (temperature)",
    thermal_hint: "Land surface temperature in degrees Celsius.",
    layer_lst: "Show LST",
    lst_on: "LST: active · temperature in °C",
    lst_off: "LST: off",
    lst_loading: "Loading thermal raster...",
    lst_error: "Could not load GeoTIFF. Check the file path.",
    lst_legend: "Land surface temperature (°C)",
    lst_click: "Click on the raster to query temperature.",
    lst_outside: "Point is outside raster coverage.",
    lst_nodata: "No temperature value at this pixel.",
    lst_value: "Land surface temperature",
    chart_title: "Canopy chart",
    rank_title: "Ranking",
    layers_title: "Layers",
    layer_trees: "Trees",
    layer_buffer: "Buffer",
    export_title: "Export",
    download: "Download",
    footer: "Bucaramanga census 2018 · Univalle",
    skip: "Skip",
    prev: "Back",
    next: "Next",
    done: "Done",
    no_trees: "No trees in buffer",
    need_center: "Set the center on the map.",
    bad_radius: "Invalid radius.",
    no_trees_export: "No trees in buffer.",
    need_chart: "Run analysis first.",
    marked: "To remove",
    kept: "Kept",
    chart_label: "Canopy area (m²)",
    tour: [
      { el: null, title: "This GIS", text: "Measures tree-removal impact via canopy cover." },
      { el: "basemap", title: "Basemap", text: "Streets, satellite or topo." },
      { el: "buffer", title: "Buffer", text: "Click center + radius." },
      { el: "btn-buffer", title: "Find", text: "Lists trees in the area." },
      { el: "tree-list", title: "Selection", text: "Orange = remove; green = keep." },
      { el: "stats", title: "Before/after", text: "Trees and canopy m²." },
      { el: "chart", title: "Chart", text: "Visual comparison." },
      { el: "export", title: "Export", text: "CSV, GeoJSON or screenshots." }
    ]
  }
};

I18N.fr = {
  ...I18N.en,
  tab_login: "Connexion",
  tab_register: "Créer un compte",
  guest: "Continuer en invité",
  enter: "Entrer",
  create: "Créer",
  help: "Guide",
  logout: "Quitter",
  street: "Rue 3D",
  about_title: "À quoi sert ce système",
  about_text: "Simule l'impact de l'abattage d'arbres avec la couverture de canopée.",
  lang_title: "Langue",
  basemap_title: "Fond de carte",
  basemap_label: "Arrière-plan",
  buffer_title: "Buffer",
  buffer_hint: "Clic sur la carte = centre du chantier.",
  radius: "Rayon",
  meters: "mètres",
  center: "Centre (WGS84)",
  find_trees: "Chercher",
  clear: "Effacer",
  select_title: "Arbres à abattre",
  select_all: "Tous",
  select_none: "Aucun",
  stats_title: "Avant / Après",
  before: "Avant",
  after: "Après",
  thermal_title: "LST (température)",
  thermal_hint: "Température de surface en degrés Celsius.",
  layer_lst: "Afficher LST",
  lst_on: "LST : active · température en °C",
  lst_off: "LST : désactivée",
  lst_loading: "Chargement du raster thermique...",
  lst_error: "Impossible de charger le GeoTIFF.",
  lst_legend: "Température de surface (°C)",
  lst_click: "Cliquez sur le raster pour consulter la température.",
  lst_outside: "Point hors de la couverture du raster.",
  lst_nodata: "Aucune donnée pour ce pixel.",
  lst_value: "Température de surface",
  chart_title: "Graphique",
  rank_title: "Classement",
  layers_title: "Couches",
  layer_trees: "Arbres",
  layer_buffer: "Buffer",
  export_title: "Exporter",
  download: "Télécharger",
  no_trees: "Aucun arbre dans le buffer",
  need_center: "Définir le centre sur la carte.",
  bad_radius: "Rayon invalide.",
  no_trees_export: "Aucun arbre.",
  need_chart: "Lancez d'abord une analyse.",
  marked: "À abattre",
  kept: "Conservé",
  chart_label: "Surface de canopée (m²)",
  skip: "Passer",
  prev: "Précédent",
  next: "Suivant",
  done: "OK"
};

I18N.pt = {
  ...I18N.en,
  tab_login: "Entrar",
  tab_register: "Criar conta",
  guest: "Convidado",
  enter: "Entrar",
  create: "Criar",
  help: "Guia",
  logout: "Sair",
  street: "Rua 3D",
  find_trees: "Buscar",
  clear: "Limpar",
  lang_title: "Idioma",
  chart_label: "Área de copa (m²)",
  layer_lst: "Mostrar LST"
};

I18N.zh = {
  ...I18N.en,
  tab_login: "登录",
  tab_register: "注册",
  guest: "访客",
  enter: "进入",
  create: "创建",
  help: "指南",
  logout: "退出",
  street: "街景3D",
  find_trees: "查找",
  clear: "清除",
  lang_title: "语言",
  layer_lst: "显示LST"
};

I18N.hi = {
  ...I18N.en,
  tab_login: "साइन इन",
  tab_register: "खाता बनाएँ",
  guest: "अतिथि",
  enter: "प्रवेश",
  help: "गाइड",
  logout: "लॉग आउट",
  street: "स्ट्रीट 3D",
  find_trees: "खोजें",
  clear: "साफ़",
  lang_title: "भाषा"
};

I18N.ar = {
  ...I18N.en,
  tab_login: "تسجيل الدخول",
  tab_register: "إنشاء حساب",
  guest: "زائر",
  enter: "دخول",
  help: "دليل",
  logout: "خروج",
  street: "شارع 3D",
  find_trees: "بحث",
  clear: "مسح",
  lang_title: "اللغة"
};

I18N.ru = {
  ...I18N.en,
  tab_login: "Вход",
  tab_register: "Регистрация",
  guest: "Гость",
  enter: "Войти",
  help: "Гид",
  logout: "Выйти",
  street: "Улица 3D",
  find_trees: "Найти",
  clear: "Очистить",
  lang_title: "Язык"
};

I18N.de = {
  ...I18N.en,
  tab_login: "Anmelden",
  tab_register: "Konto erstellen",
  guest: "Gast",
  enter: "Eintritt",
  help: "Hilfe",
  logout: "Abmelden",
  street: "Straße 3D",
  find_trees: "Suchen",
  clear: "Löschen",
  lang_title: "Sprache"
};

I18N.ja = {
  ...I18N.en,
  tab_login: "ログイン",
  tab_register: "登録",
  guest: "ゲスト",
  enter: "入る",
  help: "ガイド",
  logout: "ログアウト",
  street: "ストリート3D",
  find_trees: "検索",
  clear: "クリア",
  lang_title: "言語"
};

let lang = localStorage.getItem("sig_lang") || "es";

function t(key) {
  return I18N[lang]?.[key] ?? I18N.en[key] ?? I18N.es[key] ?? key;
}

function fillLangSelects() {
  ["langSelect", "langSelectGate", "langSelectPanel"].forEach((id) => {
    const sel = document.getElementById(id);
    if (!sel) return;

    sel.innerHTML = LANGS
      .map((l) => `<option value="${l.code}">${l.label}</option>`)
      .join("");

    sel.value = lang;
  });
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);

    if (typeof val === "string") {
      el.innerHTML = val;
    }
  });

  fillLangSelects();

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
}

function setLang(code) {
  lang = code;
  localStorage.setItem("sig_lang", code);
  applyI18n();

  if (arbolesEnBuffer.length) {
    renderTreeList();
    actualizarRanking();
    recalcularEscenario();
  }
}

function fixText(s) {
  if (!s || typeof s !== "string") return s || "—";

  try {
    if (/Ã.|Â./.test(s)) return decodeURIComponent(escape(s));
  } catch (e) {}

  return s;
}

/* ========== AUTENTICACIÓN ========== */

const USERS_KEY = "sig_users";

function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveUsers(list) {
  localStorage.setItem(USERS_KEY, JSON.stringify(list));
}

function isLogged() {
  return !!localStorage.getItem("sig_user");
}

function setSession(u) {
  localStorage.setItem("sig_user", JSON.stringify(u));
}

function showAuthMsg(text, ok) {
  const el = document.getElementById("authMsg");
  if (!el) return;

  el.textContent = text || "";
  el.classList.toggle("ok", !!ok);
}

function showApp(show) {
  document.getElementById("loginGate").classList.toggle("hidden", show);
  document.getElementById("appShell").classList.toggle("hidden", !show);

  if (show) {
    const u = JSON.parse(localStorage.getItem("sig_user") || "{}");
    const who = document.getElementById("whoami");

    if (who) who.textContent = u.name || u.user || "";

    setTimeout(() => {
      try {
        map.invalidateSize();
      } catch (e) {}
    }, 200);
  }
}

function switchAuthTab(mode) {
  const login = mode === "login";

  document.getElementById("tabLogin").classList.toggle("active", login);
  document.getElementById("tabRegister").classList.toggle("active", !login);
  document.getElementById("formLogin").classList.toggle("hidden", !login);
  document.getElementById("formRegister").classList.toggle("hidden", login);

  showAuthMsg("");
}

/* ========== SISTEMA DE COORDENADAS ========== */

const PROJ_9377 =
  "+proj=tmerc +lat_0=4 +lon_0=-73 +k=0.9992 " +
  "+x_0=5000000 +y_0=2000000 +ellps=GRS80 " +
  "+towgs84=0,0,0,0,0,0,0 +units=m +no_defs +type=crs";

if (typeof proj4 !== "undefined") {
  proj4.defs("EPSG:9377", PROJ_9377);
}

/* ========== MAPA Y CAPAS BASE ========== */

const CENTER = [7.125, -73.119];

const basemaps = {
  osm: L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    { maxZoom: 19, attribution: "© OSM" }
  ),

  hot: L.tileLayer(
    "https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png",
    { maxZoom: 19, attribution: "© HOT" }
  ),

  cyclosm: L.tileLayer(
    "https://tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png",
    { maxZoom: 19, attribution: "© CyclOSM" }
  ),

  esri_imagery: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 19, attribution: "© Esri" }
  ),

  esri_topo: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 19, attribution: "© Esri" }
  ),

  esri_streets: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 19, attribution: "© Esri" }
  ),

  opentopo: L.tileLayer(
    "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    { maxZoom: 17, attribution: "© OpenTopo" }
  )
};

const map = L.map("map", {
  center: CENTER,
  zoom: 14
});

let currentBasemap = basemaps.esri_imagery.addTo(map);

const arbolesLayer = L.layerGroup().addTo(map);
const bufferLayer = L.layerGroup().addTo(map);
const seleccionLayer = L.layerGroup().addTo(map);

/* ========== VARIABLES DEL RASTER TÉRMICO ========== */

const LST_TIFF = "data/temp_celsius_nuevo.tif";

let lstLayer = null;
let lstImage = null;
let lstValues = null;
let lstOrigin = null;
let lstResolution = null;
let lstBounds = null;
let lstMinValue = null;
let lstMaxValue = null;
let lstNoData = null;
let lstLoading = false;
let lstLoaded = false;

/* ========== VARIABLES GENERALES ========== */

let centerMarker = null;
let centerLatLng = null;
let arbolesData = null;
let arbolesEnBuffer = [];
let idsARemover = new Set();
let chartCopa = null;

/* =========================================================
   CONEXIÓN CON BACKEND Y POSTGRESQL
   ========================================================= */

const API_HISTORIAL = "https://canopy-impact-api.onrender.com/api";

let historialActualId = null;

function obtenerUsuarioHistorial() {
  try {
    const dato = localStorage.getItem("sig_user");

    if (!dato) return "invitado";

    const usuario = JSON.parse(dato);

    if (typeof usuario === "string") {
      return usuario;
    }

    return (
      usuario.nombre ||
      usuario.name ||
      usuario.username ||
      usuario.usuario ||
      usuario.user ||
      usuario.email ||
      "invitado"
    );

  } catch (error) {
    return localStorage.getItem("sig_user") || "invitado";
  }
}

function calcularDatosParaHistorial() {
  const nA = arbolesEnBuffer.length;

  const areaAntes = arbolesEnBuffer.reduce(
    (suma, feature) =>
      suma + (Number(feature.properties?.area_copa_m2) || 0),
    0
  );

  const quedan = arbolesEnBuffer.filter(
    (feature, i) =>
      !idsARemover.has(
        treeId(feature.properties || {}, i)
      )
  );

  const nD = quedan.length;

  const areaDespues = quedan.reduce(
    (suma, feature) =>
      suma + (Number(feature.properties?.area_copa_m2) || 0),
    0
  );

  const perdida = Math.max(0, areaAntes - areaDespues);

  const porcentaje =
    areaAntes > 0
      ? (perdida / areaAntes) * 100
      : 0;

  return {
    arboles_encontrados: nA,
    arboles_seleccionados_tala: nA - nD,
    area_copa_antes_m2: areaAntes,
    area_copa_despues_m2: areaDespues,
    perdida_copa_m2: perdida,
    porcentaje_perdida: porcentaje
  };
}

async function guardarNuevaBusquedaHistorial(radio) {
  try {
    if (!centerLatLng) return;

    const datos = calcularDatosParaHistorial();

    const respuesta = await fetch(
      `${API_HISTORIAL}/historial`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          usuario: obtenerUsuarioHistorial(),
          tipo_busqueda: "buffer",
          latitud: centerLatLng.lat,
          longitud: centerLatLng.lng,
          radio_metros: radio,
          ...datos,
          observaciones:
            "Área calculada como suma de áreas de copa por árbol; no corresponde a una unión geométrica."
        })
      }
    );

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
      throw new Error(
        resultado.error || "Error guardando búsqueda"
      );
    }

    if (!resultado.id_busqueda) {
      throw new Error(
        "El servidor no devolvió el identificador del historial."
      );
    }

    historialActualId = resultado.id_busqueda;

    console.log(
      "Búsqueda guardada en PostgreSQL. ID:",
      historialActualId
    );

    await actualizarBusquedaHistorial();

  } catch (error) {
    console.error(
      "No se pudo guardar el historial:",
      error
    );

    historialActualId = null;

    alert(
      "El análisis se realizó, pero no se pudo guardar en PostgreSQL. Verifica que el backend esté activo."
    );
  }
}

async function actualizarBusquedaHistorial() {
  if (!historialActualId) return;

  try {
    const datos = calcularDatosParaHistorial();

    const respuesta = await fetch(
      `${API_HISTORIAL}/historial/${historialActualId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(datos)
      }
    );

    if (!respuesta.ok) {
      const resultado = await respuesta.json().catch(() => ({}));

      throw new Error(
        resultado.error || "No se pudo actualizar el escenario"
      );
    }

    console.log(
      "Escenario actualizado en PostgreSQL."
    );

  } catch (error) {
    console.error(
      "Error actualizando el historial:",
      error
    );
  }
}

async function comprobarConexionAPI() {
  try {
    const respuesta = await fetch(
      `${API_HISTORIAL}/health`
    );

    const resultado = await respuesta.json();

    console.log("Estado de la API:", resultado);

    return resultado;

  } catch (error) {
    console.error(
      "No se pudo contactar el backend:",
      error
    );

    return null;
  }
}

/* ========== FUNCIONES DE ÁRBOLES ========== */

function treeId(p, i) {
  return String(
    p.id_arbol ??
    p.objectid ??
    p.OBJECTID ??
    `tmp-${i}`
  );
}

function radiusMeters() {
  const v = Number(
    document.getElementById("bufferValue").value
  );

  const u =
    document.getElementById("bufferUnit").value;

  if (!v || v <= 0) return null;

  return u === "m"
    ? v
    : Math.sqrt((v * 10000) / Math.PI);
}

function popupHtml(p) {
  return `
    <strong>${fixText(p.nom_comun) || "Tree"}</strong><br/>
    ${fixText(p.nom_cient) || "—"}<br/>
    ID: ${p.id_arbol || p.objectid || "—"}<br/>
    ${
      p.area_copa_m2 != null
        ? Number(p.area_copa_m2).toFixed(1) + " m²"
        : "—"
    }
  `;
}

function featuresInBuffer(latlng, r) {
  if (!arbolesData?.features) return [];

  return arbolesData.features.filter((f) => {
    if (f.geometry?.type !== "Point") return false;

    const [lng, lat] = f.geometry.coordinates;

    return map.distance(
      latlng,
      L.latLng(lat, lng)
    ) <= r;
  });
}

/* =========================================================
   RASTER LST - CARGA DEL GEOTIFF
   ========================================================= */

async function cargarRasterLST() {
  if (lstLoaded) return true;
  if (lstLoading) return false;

  lstLoading = true;

  const info = document.getElementById("lstInfo");

  if (info) {
    info.textContent = t("lst_loading");
  }

  try {
    if (typeof GeoTIFF === "undefined") {
      throw new Error(
        "La biblioteca GeoTIFF no está disponible."
      );
    }

    if (typeof proj4 === "undefined") {
      throw new Error(
        "La biblioteca Proj4js no está disponible."
      );
    }

    const tiff = await GeoTIFF.fromUrl(LST_TIFF);

    lstImage = await tiff.getImage();

    const rasters = await lstImage.readRasters({
      interleave: false
    });

    lstValues = rasters[0];

    const width = lstImage.getWidth();
    const height = lstImage.getHeight();

    /*
      IMPORTANTE:
      No utilizamos getOrigin() ni getResolution(),
      porque GeoTIFF.js puede lanzar el error:
      "The image does not have an affine transformation."

      Leemos directamente las etiquetas del TIFF.
    */

    const tags = lstImage.getFileDirectory();

    let originX = null;
    let originY = null;
    let pixelX = null;
    let pixelY = null;

    if (tags.ModelTransformation) {

      const m = tags.ModelTransformation;

      originX = Number(m[3]);
      originY = Number(m[7]);

      pixelX = Number(m[0]);
      pixelY = Number(m[5]);

      if (
        Math.abs(Number(m[1])) > 1e-10 ||
        Math.abs(Number(m[4])) > 1e-10
      ) {
        throw new Error(
          "El raster tiene rotación y requiere un tratamiento adicional."
        );
      }

    } else if (
      tags.ModelTiepoint &&
      tags.ModelPixelScale
    ) {

      const tie = tags.ModelTiepoint;
      const scale = tags.ModelPixelScale;

      originX =
        Number(tie[3]) -
        Number(tie[0]) * Number(scale[0]);

      originY =
        Number(tie[4]) +
        Number(tie[1]) * Number(scale[1]);

      pixelX = Number(scale[0]);
      pixelY = -Number(scale[1]);

    }

    /*
      RESPALDO DE GEOREFERENCIACIÓN:
      Valores comprobados en las propiedades de QGIS
      para temp_celsius_nuevo.tif.

      CRS: EPSG:9377
      Origen: 4981072.2937, 2351729.5168
      Tamaño de píxel: 69.9549203, -69.9549203

      Se usan únicamente si el TIFF no expone sus
      etiquetas geográficas a GeoTIFF.js.
    */

    if (
      !Number.isFinite(originX) ||
      !Number.isFinite(originY) ||
      !Number.isFinite(pixelX) ||
      !Number.isFinite(pixelY) ||
      pixelX === 0 ||
      pixelY === 0
    ) {

      console.warn(
        "No se pudieron leer las etiquetas geográficas. Se aplican los valores verificados en QGIS."
      );

      originX = 4981072.2937;
      originY = 2351729.5168;

      pixelX = 69.9549203252;
      pixelY = -69.9549203390;
    }

    lstOrigin = [originX, originY];
    lstResolution = [pixelX, pixelY];

    console.log("===== GEOTIFF LST =====");
    console.log("Archivo:", LST_TIFF);
    console.log("Dimensiones:", width, height);
    console.log("Origen:", lstOrigin);
    console.log("Resolución:", lstResolution);
    console.log("ModelTiepoint:", tags.ModelTiepoint);
    console.log("ModelPixelScale:", tags.ModelPixelScale);
    console.log("ModelTransformation:", tags.ModelTransformation);
    console.log("GeoKeys:", lstImage.getGeoKeys?.());
    console.log("=======================");

    // Obtener NoData
    try {
      const nd = lstImage.getGDALNoData();

      if (
        nd !== null &&
        nd !== undefined &&
        nd !== ""
      ) {
        lstNoData = Number(nd);
      }

    } catch (e) {
      lstNoData = null;
    }

    // Calcular temperaturas mínimas y máximas
    let min = Infinity;
    let max = -Infinity;

    for (let i = 0; i < lstValues.length; i++) {

      const value = Number(lstValues[i]);

      if (!Number.isFinite(value)) continue;

      if (
        lstNoData !== null &&
        Number.isFinite(lstNoData) &&
        value === lstNoData
      ) {
        continue;
      }

      if (value < min) min = value;
      if (value > max) max = value;
    }

    if (
      !Number.isFinite(min) ||
      !Number.isFinite(max)
    ) {
      throw new Error(
        "El raster no contiene temperaturas válidas."
      );
    }

    lstMinValue = min;
    lstMaxValue = max;

    // Extensión espacial del raster
    const minX = originX;
    const maxY = originY;

    const maxX =
      minX + width * pixelX;

    const minY =
      maxY + height * pixelY;

    // Transformación de EPSG:9377 a EPSG:4326
    const sw = proj4(
      "EPSG:9377",
      "EPSG:4326",
      [minX, minY]
    );

    const ne = proj4(
      "EPSG:9377",
      "EPSG:4326",
      [maxX, maxY]
    );

    lstBounds = [
      [sw[1], sw[0]],
      [ne[1], ne[0]]
    ];

    // Crear visualización térmica
    crearImagenTermica(width, height);

    const minElement =
      document.getElementById("lstMin");

    const maxElement =
      document.getElementById("lstMax");

    if (minElement) {
      minElement.textContent =
        `${lstMinValue.toFixed(1)} °C`;
    }

    if (maxElement) {
      maxElement.textContent =
        `${lstMaxValue.toFixed(1)} °C`;
    }

    lstLoaded = true;
    lstLoading = false;

    if (info) {
      info.textContent = t("lst_on");
    }

    console.log(
      "Raster LST cargado correctamente.",
      {
        minimo: lstMinValue,
        maximo: lstMaxValue,
        bounds: lstBounds
      }
    );

    return true;

  } catch (error) {

    console.error(
      "Error cargando el raster LST:",
      error
    );

    lstLoading = false;

    if (info) {
      info.textContent =
        `${t("lst_error")} ${error.message || ""}`;
    }

    throw error;
  }
}

/* =========================================================
   RASTER LST - ESCALA DE COLORES
   ========================================================= */

const LST_COLORS = [
  { p: 0.00, c: [49, 54, 149] },
  { p: 0.17, c: [69, 117, 180] },
  { p: 0.33, c: [116, 173, 209] },
  { p: 0.50, c: [171, 217, 163] },
  { p: 0.67, c: [254, 224, 144] },
  { p: 0.83, c: [244, 109, 67] },
  { p: 1.00, c: [165, 0, 38] }
];

function colorTemperatura(value) {
  const range = lstMaxValue - lstMinValue;

  let p = range > 0
    ? (value - lstMinValue) / range
    : 0.5;

  p = Math.max(0, Math.min(1, p));

  let lower = LST_COLORS[0];
  let upper = LST_COLORS[LST_COLORS.length - 1];

  for (let i = 0; i < LST_COLORS.length - 1; i++) {
    if (
      p >= LST_COLORS[i].p &&
      p <= LST_COLORS[i + 1].p
    ) {
      lower = LST_COLORS[i];
      upper = LST_COLORS[i + 1];
      break;
    }
  }

  const localP =
    (p - lower.p) /
    (upper.p - lower.p || 1);

  const r = Math.round(
    lower.c[0] +
    (upper.c[0] - lower.c[0]) * localP
  );

  const g = Math.round(
    lower.c[1] +
    (upper.c[1] - lower.c[1]) * localP
  );

  const b = Math.round(
    lower.c[2] +
    (upper.c[2] - lower.c[2]) * localP
  );

  return [r, g, b];
}

/* =========================================================
   RASTER LST - CONSTRUCCIÓN DE IMAGEN
   ========================================================= */

function crearImagenTermica(width, height) {
  const canvas = document.createElement("canvas");

  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");

  const imageData = ctx.createImageData(
    width,
    height
  );

  for (let i = 0; i < lstValues.length; i++) {
    const value = Number(lstValues[i]);
    const index = i * 4;

    const valido =
      Number.isFinite(value) &&
      !(
        lstNoData !== null &&
        Number.isFinite(lstNoData) &&
        value === lstNoData
      );

    if (!valido) {
      imageData.data[index + 3] = 0;
      continue;
    }

    const rgb = colorTemperatura(value);

    imageData.data[index] = rgb[0];
    imageData.data[index + 1] = rgb[1];
    imageData.data[index + 2] = rgb[2];
    imageData.data[index + 3] = 190;
  }

  ctx.putImageData(imageData, 0, 0);

  const imageUrl = canvas.toDataURL("image/png");

  lstLayer = L.imageOverlay(
    imageUrl,
    lstBounds,
    {
      opacity: 0.82,
      interactive: false,
      zIndex: 400
    }
  );
}

/* =========================================================
   RASTER LST - CONSULTA DE TEMPERATURA
   ========================================================= */

function consultarTemperatura(latlng) {
  if (!lstLoaded || !lstImage || !lstValues) {
    return {
      estado: "no_cargado"
    };
  }

  const projected = proj4(
    "EPSG:4326",
    "EPSG:9377",
    [latlng.lng, latlng.lat]
  );

  const x = projected[0];
  const y = projected[1];

  const width = lstImage.getWidth();
  const height = lstImage.getHeight();

  const col = Math.floor(
    (x - lstOrigin[0]) / lstResolution[0]
  );

  const row = Math.floor(
    (y - lstOrigin[1]) / lstResolution[1]
  );

  if (
    col < 0 ||
    row < 0 ||
    col >= width ||
    row >= height
  ) {
    return {
      estado: "fuera"
    };
  }

  const index = row * width + col;
  const value = Number(lstValues[index]);

  if (
    !Number.isFinite(value) ||
    (
      lstNoData !== null &&
      Number.isFinite(lstNoData) &&
      value === lstNoData
    )
  ) {
    return {
      estado: "nodata"
    };
  }

  return {
    estado: "ok",
    temperatura: value,
    fila: row,
    columna: col,
    x: x,
    y: y
  };
}

function mostrarConsultaTemperatura(latlng) {
  if (!document.getElementById("chkLst").checked) {
    return;
  }

  const resultado = consultarTemperatura(latlng);
  const query = document.getElementById("lstQuery");

  if (resultado.estado === "no_cargado") return;

  if (resultado.estado === "fuera") {
    if (query) {
      query.textContent = t("lst_outside");
    }

    L.popup()
      .setLatLng(latlng)
      .setContent(t("lst_outside"))
      .openOn(map);

    return;
  }

  if (resultado.estado === "nodata") {
    if (query) {
      query.textContent = t("lst_nodata");
    }

    L.popup()
      .setLatLng(latlng)
      .setContent(t("lst_nodata"))
      .openOn(map);

    return;
  }

  const temp = resultado.temperatura.toFixed(2);

  if (query) {
    query.textContent =
      `${t("lst_value")}: ${temp} °C`;
  }

  const contenido = `
    <div class="lst-popup">
      <strong>${temp} °C</strong><br/>
      ${t("lst_value")}<br/>
      <small>Fila: ${resultado.fila + 1} · Columna: ${resultado.columna + 1}</small>
    </div>
  `;

  L.popup()
    .setLatLng(latlng)
    .setContent(contenido)
    .openOn(map);
}

/* =========================================================
   GRÁFICO DE COBERTURA DE COPA
   ========================================================= */

function actualizarGrafico(a, b) {
  const ctx = document.getElementById("chartCopa");

  if (!ctx || typeof Chart === "undefined") return;

  const tipo =
    document.getElementById("chartType").value || "bar";

  if (chartCopa) {
    chartCopa.destroy();
  }

  chartCopa = new Chart(ctx, {
    type: tipo,

    data: {
      labels: [
        t("before"),
        t("after")
      ],

      datasets: [
        {
          label: t("chart_label"),
          data: [a, b],
          backgroundColor: ["#1f6b4a", "#e8590c"],
          borderColor: ["#1f6b4a", "#e8590c"],
          borderWidth: 1
        }
      ]
    },

    options: {
      responsive: true,

      plugins: {
        legend: {
          display: true,
          labels: {
            color: "#c5d0dc"
          }
        },

        title: {
          display: true,
          text: t("chart_label"),
          color: "#e8eef4"
        },

        tooltip: {
          callbacks: {
            label: (c) =>
              `${Number(c.raw).toFixed(1)} m²`
          }
        }
      },

      scales:
        tipo === "doughnut"
          ? {}
          : {
              y: {
                beginAtZero: true,

                title: {
                  display: true,
                  text: "m²",
                  color: "#9aa8b8"
                },

                ticks: {
                  color: "#9aa8b8"
                },

                grid: {
                  color: "#2a3645"
                }
              },

              x: {
                ticks: {
                  color: "#9aa8b8"
                },

                grid: {
                  color: "#2a3645"
                }
              }
            }
    }
  });
}

/* ========== MARCADORES DE ÁRBOLES SELECCIONADOS ========== */

function pintarMarcadores() {
  seleccionLayer.clearLayers();

  arbolesEnBuffer.forEach((f, i) => {
    const p = f.properties || {};
    const id = treeId(p, i);

    const [lng, lat] = f.geometry.coordinates;

    const marcado = idsARemover.has(id);

    const m = L.circleMarker([lat, lng], {
      radius: 7,
      color: marcado ? "#e8590c" : "#1f6b4a",
      weight: 2,
      fillColor: marcado ? "#ffb38a" : "#3f9b6a",
      fillOpacity: 0.9
    })
      .bindPopup(
        popupHtml(p) +
        `<br/><em>${marcado ? t("marked") : t("kept")}</em>`
      )
      .addTo(seleccionLayer);

    m.on("click", (ev) => {
      L.DomEvent.stopPropagation(ev);

      if (idsARemover.has(id)) {
        idsARemover.delete(id);
      } else {
        idsARemover.add(id);
      }

      renderTreeList();
      recalcularEscenario();
    });
  });
}

/* ========== RECÁLCULO DEL ESCENARIO ========== */

function recalcularEscenario() {
  const nA = arbolesEnBuffer.length;

  const sA = arbolesEnBuffer.reduce(
    (a, f) =>
      a + (Number(f.properties?.area_copa_m2) || 0),
    0
  );

  const quedan = arbolesEnBuffer.filter(
    (f, i) =>
      !idsARemover.has(
        treeId(f.properties || {}, i)
      )
  );

  const nD = quedan.length;

  const sD = quedan.reduce(
    (a, f) =>
      a + (Number(f.properties?.area_copa_m2) || 0),
    0
  );

  const perdida = Math.max(0, sA - sD);

  const pct =
    sA > 0
      ? (perdida / sA) * 100
      : 0;

  document.getElementById("statAntes").innerHTML =
    `<strong>${nA}</strong><br/>${sA.toFixed(1)} m²`;

  document.getElementById("statDespues").innerHTML =
    `<strong>${nD}</strong><br/>${sD.toFixed(1)} m²`;

  document.getElementById("statDelta").textContent =
    `Δ: ${nD - nA} · -${perdida.toFixed(1)} m² (${pct.toFixed(1)} % pérdida)`;

  actualizarGrafico(sA, sD);

  pintarMarcadores();

  actualizarBusquedaHistorial();
}

/* ========== LISTA DE ÁRBOLES ========== */

function renderTreeList() {
  const box = document.getElementById("treeList");

  box.innerHTML = "";

  if (!arbolesEnBuffer.length) {
    box.innerHTML =
      `<div class="tree-item">${t("no_trees")}</div>`;

    return;
  }

  arbolesEnBuffer.forEach((f, i) => {
    const p = f.properties || {};
    const id = treeId(p, i);

    const div = document.createElement("div");

    div.className = "tree-item";

    div.innerHTML = `
      <input
        type="checkbox"
        id="t-${id}"
        data-id="${id}"
        ${idsARemover.has(id) ? "checked" : ""}
      />

      <label for="t-${id}">
        <strong>${fixText(p.nom_comun) || "Tree"}</strong><br/>
        ${(Number(p.area_copa_m2) || 0).toFixed(1)} m² · ${id}
      </label>
    `;

    box.appendChild(div);
  });

  box.querySelectorAll("input").forEach((chk) => {
    chk.addEventListener("change", () => {
      const id = chk.getAttribute("data-id");

      if (chk.checked) {
        idsARemover.add(id);
      } else {
        idsARemover.delete(id);
      }

      recalcularEscenario();
    });
  });
}

/* ========== RANKING ========== */

function actualizarRanking() {
  const top = [...arbolesEnBuffer]
    .sort(
      (a, b) =>
        (Number(b.properties?.area_copa_m2) || 0) -
        (Number(a.properties?.area_copa_m2) || 0)
    )
    .slice(0, 5);

  const ol = document.getElementById("rankingList");

  ol.innerHTML = "";

  top.forEach((f) => {
    const p = f.properties || {};
    const li = document.createElement("li");

    li.textContent =
      `${fixText(p.nom_comun) || "Tree"} — ` +
      `${(Number(p.area_copa_m2) || 0).toFixed(1)} m²`;

    ol.appendChild(li);
  });
}

/* ========== RECORRIDO GUIADO ========== */

let tourIndex = 0;

function placeTourCard(rect) {
  const card = document.getElementById("tourCard");

  let top = rect ? rect.bottom + 12 : 100;

  let left = rect
    ? Math.min(rect.left, window.innerWidth - 420)
    : 24;

  if (left < 8) left = 8;

  if (top + 160 > window.innerHeight) {
    top = Math.max(
      8,
      (rect?.top || 120) - 160
    );
  }

  card.style.top = top + "px";
  card.style.left = left + "px";
}

function showTour(i) {
  const steps = t("tour");

  if (!Array.isArray(steps)) return;

  tourIndex = Math.max(
    0,
    Math.min(i, steps.length - 1)
  );

  const step = steps[tourIndex];

  document.getElementById("tour").classList.remove("hidden");

  document.getElementById("tourStep").textContent =
    `${tourIndex + 1} / ${steps.length}`;

  document.getElementById("tourTitle").textContent =
    step.title;

  document.getElementById("tourText").textContent =
    step.text;

  document.getElementById("tourPrev").disabled =
    tourIndex === 0;

  document.getElementById("tourNext").textContent =
    tourIndex === steps.length - 1
      ? t("done")
      : t("next");

  const spot = document.getElementById("tourSpot");

  let rect = null;

  if (step.el) {
    const el = document.querySelector(
      `[data-tour="${step.el}"]`
    );

    if (el) {
      el.scrollIntoView({
        block: "nearest"
      });

      rect = el.getBoundingClientRect();

      spot.style.display = "block";
      spot.style.top = rect.top - 8 + "px";
      spot.style.left = rect.left - 8 + "px";
      spot.style.width = rect.width + 16 + "px";
      spot.style.height = rect.height + 16 + "px";

    } else {
      spot.style.display = "none";
    }

  } else {
    spot.style.display = "none";
  }

  requestAnimationFrame(() =>
    placeTourCard(
      rect || {
        top: 90,
        bottom: 90,
        left: 24
      }
    )
  );
}

function startTour() {
  showTour(0);
}

function hideTour() {
  document.getElementById("tour").classList.add("hidden");

  localStorage.setItem("sig_tour_done", "1");
}

/* =========================================================
   EVENTOS DE LA APLICACIÓN
   ========================================================= */

/* Pestañas de autenticación */

document.getElementById("tabLogin").onclick = () =>
  switchAuthTab("login");

document.getElementById("tabRegister").onclick = () =>
  switchAuthTab("register");

/* Registro */

document.getElementById("btnRegister").onclick = () => {
  const name =
    document.getElementById("regName").value.trim();

  const user =
    document.getElementById("regUser").value.trim().toLowerCase();

  const pass =
    document.getElementById("regPass").value;

  const pass2 =
    document.getElementById("regPass2").value;

  if (!name || !user || !pass || !pass2) {
    return showAuthMsg(t("err_empty"));
  }

  if (pass.length < 4) {
    return showAuthMsg(t("err_short"));
  }

  if (pass !== pass2) {
    return showAuthMsg(t("err_pass_match"));
  }

  const users = getUsers();

  if (users.some((u) => u.user === user)) {
    return showAuthMsg(t("err_exists"));
  }

  users.push({
    user,
    name,
    pass,
    created: new Date().toISOString()
  });

  saveUsers(users);

  showAuthMsg(t("ok_register"), true);

  switchAuthTab("login");

  document.getElementById("loginUser").value = user;
};

/* Inicio de sesión */

document.getElementById("btnLogin").onclick = () => {
  const user =
    document.getElementById("loginUser").value.trim().toLowerCase();

  const pass =
    document.getElementById("loginPass").value;

  if (!user || !pass) {
    return showAuthMsg(t("err_empty"));
  }

  const found = getUsers().find(
    (u) => u.user === user && u.pass === pass
  );

  if (!found) {
    return showAuthMsg(t("err_login"));
  }

  setSession({
    user: found.user,
    name: found.name
  });

  showApp(true);

  if (!localStorage.getItem("sig_tour_done")) {
    startTour();
  }
};

/* Invitado */

document.getElementById("btnGuest").onclick = () => {
  setSession({
    user: "guest",
    name: "Guest"
  });

  showApp(true);
};

/* Cerrar sesión */

document.getElementById("btnLogout").onclick = () => {
  localStorage.removeItem("sig_user");

  historialActualId = null;

  showApp(false);
};

/* Enter para iniciar sesión */

document.getElementById("loginPass").onkeydown = (e) => {
  if (e.key === "Enter") {
    document.getElementById("btnLogin").click();
  }
};

/* Idiomas */

[
  "langSelect",
  "langSelectGate",
  "langSelectPanel"
].forEach((id) => {
  document.getElementById(id)?.addEventListener(
    "change",
    (e) => setLang(e.target.value)
  );
});

/* Mapa base */

document.getElementById("basemapSelect").onchange = (e) => {
  const nuevaCapa = basemaps[e.target.value];

  if (!nuevaCapa) return;

  map.removeLayer(currentBasemap);

  currentBasemap = nuevaCapa.addTo(map);
};

/* Clic en el mapa */

map.on("click", (e) => {
  centerLatLng = e.latlng;

  document.getElementById("centerCoords").value =
    `${e.latlng.lat.toFixed(6)}, ${e.latlng.lng.toFixed(6)}`;

  if (centerMarker) {
    centerMarker.setLatLng(e.latlng);
  } else {
    centerMarker = L.marker(e.latlng).addTo(map);
  }

  mostrarConsultaTemperatura(e.latlng);
});

/* =========================================================
   BÚSQUEDA DE ÁRBOLES Y REGISTRO EN POSTGRESQL
   ========================================================= */

document.getElementById("btnBuffer").onclick = async () => {
  if (!centerLatLng) {
    return alert(t("need_center"));
  }

  const r = radiusMeters();

  if (!r) {
    return alert(t("bad_radius"));
  }

  historialActualId = null;

  bufferLayer.clearLayers();

  L.circle(centerLatLng, {
    radius: r,
    color: "#e8590c",
    weight: 2,
    fillOpacity: 0.12
  }).addTo(bufferLayer);

  arbolesEnBuffer =
    featuresInBuffer(centerLatLng, r);

  idsARemover = new Set();

  renderTreeList();

  actualizarRanking();

  recalcularEscenario();

  await guardarNuevaBusquedaHistorial(r);
};

/* Seleccionar todos */

document.getElementById("btnAll").onclick = () => {
  arbolesEnBuffer.forEach((f, i) => {
    idsARemover.add(
      treeId(f.properties || {}, i)
    );
  });

  renderTreeList();

  recalcularEscenario();
};

/* Deseleccionar todos */

document.getElementById("btnNone").onclick = () => {
  idsARemover.clear();

  renderTreeList();

  recalcularEscenario();
};

/* Tipo de gráfico */

document.getElementById("chartType").onchange = () =>
  recalcularEscenario();

/* Limpiar análisis */

document.getElementById("btnClear").onclick = () => {
  historialActualId = null;

  bufferLayer.clearLayers();
  seleccionLayer.clearLayers();

  if (centerMarker) {
    map.removeLayer(centerMarker);
    centerMarker = null;
  }

  centerLatLng = null;
  arbolesEnBuffer = [];
  idsARemover.clear();

  document.getElementById("centerCoords").value = "";

  document.getElementById("statAntes").textContent = "—";
  document.getElementById("statDespues").textContent = "—";
  document.getElementById("statDelta").textContent = "Δ: —";

  document.getElementById("treeList").innerHTML = "";
  document.getElementById("rankingList").innerHTML = "";

  if (chartCopa) {
    chartCopa.destroy();
    chartCopa = null;
  }
};

/* Mostrar / ocultar árboles */

document.getElementById("chkArboles").onchange = (e) => {
  if (e.target.checked) {
    arbolesLayer.addTo(map);
  } else {
    map.removeLayer(arbolesLayer);
  }
};

/* Mostrar / ocultar buffer */

document.getElementById("chkBuffer").onchange = (e) => {
  if (e.target.checked) {
    bufferLayer.addTo(map);
  } else {
    map.removeLayer(bufferLayer);
  }
};

/* =========================================================
   ACTIVAR / DESACTIVAR CAPA TÉRMICA
   ========================================================= */

document.getElementById("chkLst").onchange = async (e) => {
  const info = document.getElementById("lstInfo");
  const legend = document.getElementById("lstLegend");

  if (e.target.checked) {
    try {
      await cargarRasterLST();

      if (lstLayer && !map.hasLayer(lstLayer)) {
        lstLayer.addTo(map);
      }

      if (lstLayer) {
        lstLayer.bringToFront();
      }

      legend.classList.remove("hidden");

      info.textContent = t("lst_on");

      map.fitBounds(lstBounds, {
        padding: [20, 20]
      });

    } catch (error) {
      console.error(error);

      e.target.checked = false;

      legend.classList.add("hidden");

      info.textContent =
        `${t("lst_error")} ${error.message || ""}`;
    }

  } else {
    if (lstLayer && map.hasLayer(lstLayer)) {
      map.removeLayer(lstLayer);
    }

    legend.classList.add("hidden");

    info.textContent = t("lst_off");

    map.closePopup();
  }
};

/* Google Street View */

document.getElementById("btnStreet").onclick = () => {
  if (!centerLatLng) {
    return alert(t("need_center"));
  }

  window.open(
    `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${centerLatLng.lat},${centerLatLng.lng}`,
    "_blank"
  );
};

/* =========================================================
   EXPORTACIONES
   ========================================================= */

document.getElementById("btnExport").onclick = async () => {
  const fmt =
    document.getElementById("exportFormat").value;

  /* CSV */

  if (fmt === "csv") {
    if (!arbolesEnBuffer.length) {
      return alert(t("no_trees_export"));
    }

    const header =
      "id_arbol,nom_comun,area_copa_m2,a_talar";

    const rows = arbolesEnBuffer.map((f, i) => {
      const p = f.properties || {};
      const id = treeId(p, i);

      const nom = String(
        fixText(p.nom_comun) || ""
      ).replaceAll('"', '""');

      return (
        `"${id}","${nom}","${p.area_copa_m2 ?? ""}",` +
        `"${idsARemover.has(id) ? "yes" : "no"}"`
      );
    });

    const blob = new Blob(
      [
        "\uFEFF" + header + "\n" + rows.join("\n")
      ],
      {
        type: "text/csv;charset=utf-8"
      }
    );

    const a = document.createElement("a");

    a.href = URL.createObjectURL(blob);
    a.download = "arboles_buffer.csv";
    a.click();

    URL.revokeObjectURL(a.href);

    return;
  }

  /* GeoJSON */

  if (fmt === "geojson") {
    if (!arbolesEnBuffer.length) {
      return alert(t("no_trees_export"));
    }

    const blob = new Blob(
      [
        JSON.stringify(
          {
            type: "FeatureCollection",
            features: arbolesEnBuffer
          },
          null,
          2
        )
      ],
      {
        type: "application/geo+json"
      }
    );

    const a = document.createElement("a");

    a.href = URL.createObjectURL(blob);
    a.download = "arboles_buffer.geojson";
    a.click();

    URL.revokeObjectURL(a.href);

    return;
  }

  /* PNG del gráfico */

  if (fmt === "png_chart") {
    if (!chartCopa) {
      return alert(t("need_chart"));
    }

    const a = document.createElement("a");

    a.href = chartCopa.toBase64Image(
      "image/png",
      1
    );

    a.download = "grafico_copa.png";
    a.click();

    return;
  }

  /* PNG del mapa */

  if (fmt === "png_map") {
    try {
      if (typeof html2canvas === "undefined") {
        return alert("html2canvas no cargó");
      }

      const canvas = await html2canvas(
        document.getElementById("map"),
        {
          useCORS: true,
          allowTaint: true,
          logging: false
        }
      );

      const a = document.createElement("a");

      a.href = canvas.toDataURL("image/png");
      a.download = "mapa.png";
      a.click();

    } catch (err) {
      alert(
        "No se pudo capturar el mapa (CORS). " +
        "Usa CSV o captura manual (Win+Shift+S)."
      );

      console.error(err);
    }
  }
};

/* ========== RECORRIDO GUIADO ========== */

document.getElementById("btnHelp").onclick =
  startTour;

document.getElementById("tourSkip").onclick =
  hideTour;

document.getElementById("tourPrev").onclick =
  () => showTour(tourIndex - 1);

document.getElementById("tourNext").onclick = () => {
  const steps = t("tour");

  if (tourIndex >= steps.length - 1) {
    hideTour();
  } else {
    showTour(tourIndex + 1);
  }
};

/* =========================================================
   INICIALIZACIÓN
   ========================================================= */

applyI18n();

switchAuthTab("login");

showApp(isLogged());


/* =========================================================
   CARGA DE LOS 30.120 ÁRBOLES DESDE NEON
   CANOPY IMPACT - SIG ARBOLADO BUCARAMANGA

   Fuente: PostgreSQL / PostGIS mediante Render
   CRS origen: EPSG:9377
   CRS salida: EPSG:4326
   Formato: GeoJSON FeatureCollection

   Render:
   https://canopy-impact-api.onrender.com/api/arboles
   ========================================================= */

async function cargarArbolesDesdeNeon() {

  console.log("----------------------------------------");
  console.log(" CANOPY IMPACT - CARGA DE ARBOLADO");
  console.log("----------------------------------------");

  try {

    // Mostrar estado de carga en consola
    console.log("Conectando con Neon mediante Render...");

    const respuesta = await fetch(
      `${API_HISTORIAL}/arboles`,
      {
        method: "GET",
        headers: {
          "Accept": "application/json"
        },
        cache: "no-store"
      }
    );

    if (!respuesta.ok) {
      throw new Error(
        `Error HTTP ${respuesta.status}: no fue posible consultar los árboles.`
      );
    }

    const resultado = await respuesta.json();

    // Comprobar respuesta de la API
    if (!resultado.ok) {
      throw new Error(
        resultado.detalle ||
        resultado.error ||
        "La API no devolvió una respuesta correcta."
      );
    }

    // Comprobar estructura GeoJSON
    if (
      !resultado.datos ||
      resultado.datos.type !== "FeatureCollection" ||
      !Array.isArray(resultado.datos.features)
    ) {
      throw new Error(
        "La respuesta de Render no contiene un GeoJSON válido."
      );
    }

    // Guardar GeoJSON en la variable utilizada
    // por todas las funciones espaciales del sistema.
    arbolesData = resultado.datos;

    const totalArboles = arbolesData.features.length;

    console.log("Conexión establecida correctamente.");
    console.log("CRS de origen:", resultado.crs_origen);
    console.log("CRS de salida:", resultado.crs_salida);
    console.log("Total de árboles:", totalArboles);

    // Comprobar que existan árboles
    if (totalArboles === 0) {
      throw new Error(
        "La base de datos no devolvió registros de árboles."
      );
    }

    // =====================================================
    // RENDERIZADO OPTIMIZADO CON CANVAS
    // =====================================================

    // Canvas evita crear decenas de miles de elementos SVG.
    // Mantiene la interacción y los popups de Leaflet.

    const treeCanvasRenderer = L.canvas({
      padding: 0.5
    });

    // Limpiar la capa antes de cargar los registros
    arbolesLayer.clearLayers();

    // Dibujar los árboles en el mapa
    const capaArboles = L.geoJSON(
      arbolesData,
      {

        pointToLayer: (feature, latlng) => {

          return L.circleMarker(
            latlng,
            {
              renderer: treeCanvasRenderer,
              radius: 4,
              color: "#1f6b4a",
              weight: 1,
              fillColor: "#3f9b6a",
              fillOpacity: 0.85
            }
          );

        },

        onEachFeature: (feature, layer) => {

          layer.bindPopup(
            popupHtml(feature.properties || {})
          );

        }

      }
    );

    // Agregar todos los árboles a la capa principal
    capaArboles.addTo(arbolesLayer);

    // =====================================================
    // COMPROBACIÓN FINAL
    // =====================================================

    console.log("----------------------------------------");
    console.log(" CARGA DE ÁRBOLES COMPLETADA");
    console.log("----------------------------------------");
    console.log(
      "Árboles recibidos:",
      totalArboles
    );
    console.log(
      "Árboles dibujados:",
      capaArboles.getLayers().length
    );
    console.log(
      "Sistema de coordenadas:",
      resultado.crs_salida
    );
    console.log(
      "Origen de datos: Neon PostgreSQL"
    );
    console.log("----------------------------------------");

    // Información disponible para depuración
    window.canopyArboles = {
      total: totalArboles,
      crs: resultado.crs_salida,
      geojson: arbolesData
    };

    // Devolver resultado
    return true;

  } catch (error) {

    console.error("----------------------------------------");
    console.error(" ERROR CARGANDO LOS ÁRBOLES");
    console.error("----------------------------------------");
    console.error(error);

    arbolesData = null;

    alert(
      "No fue posible cargar los árboles desde Neon.\n\n" +
      error.message
    );

    return false;

  }

}

// =========================================================
// INICIAR CARGA DE ÁRBOLES
// =========================================================

cargarArbolesDesdeNeon();


/* =========================================================
   CANOPY IMPACT - SELECCIÓN ESPACIAL DE TALA
   Herramientas: individual, línea y polígono.
   Integra la selección con el análisis antes/después existente.
   No elimina ni modifica registros de Neon.
========================================================= */

(function iniciarSeleccionEspacialTala() {

  if (typeof L === "undefined" || !L.Control.Draw) {
    console.error("No se cargó Leaflet Draw. Revisa la conexión a internet.");
    return;
  }

  if (typeof turf === "undefined") {
    console.error("No se cargó Turf.js. Revisa la conexión a internet.");
    return;
  }

  const DISTANCIA_LINEA_METROS = 20;

  // Capa independiente para conservar los dibujos del usuario.
  const dibujosEscenarioTala = new L.FeatureGroup();
  dibujosEscenarioTala.addTo(map);

  // Evita registrar dos veces los eventos de cada árbol.
  const arbolesConEventoTala = new WeakSet();

  // Herramientas: polígono y línea.
  const controlDibujoTala = new L.Control.Draw({
    position: "topleft",

    draw: {
      polygon: {
        allowIntersection: false,
        showArea: true,
        shapeOptions: {
          color: "#e53935",
          weight: 3,
          fillColor: "#e53935",
          fillOpacity: 0.12
        }
      },

      polyline: {
        shapeOptions: {
          color: "#ff9800",
          weight: 4
        }
      },

      rectangle: false,
      circle: false,
      circlemarker: false,
      marker: false
    },

    edit: {
      featureGroup: dibujosEscenarioTala,
      edit: false,
      remove: true
    }
  });

  map.addControl(controlDibujoTala);

  // Mensaje informativo en el mapa.
  const infoTala = L.control({ position: "bottomleft" });

  infoTala.onAdd = function () {
    const div = L.DomUtil.create("div", "canopy-draw-info");

    div.innerHTML =
      "<strong>Simulación de tala</strong><br>" +
      "Clic: árbol individual<br>" +
      "Línea: árboles a 20 m<br>" +
      "Polígono: árboles dentro del área";

    return div;
  };

  infoTala.addTo(map);

  // Actualizar la lista, estadísticas y gráfico existentes.
  function actualizarAnalisisTala() {
    renderTreeList();
    actualizarRanking();
    recalcularEscenario();
  }

  // Activar clic individual sobre los árboles.
  function activarClicIndividualEnCapa(capa) {
    if (!capa || typeof capa.eachLayer !== "function") return;

    capa.eachLayer((layer) => {

      // Las capas GeoJSON contienen subcapas.
      if (typeof layer.eachLayer === "function") {
        activarClicIndividualEnCapa(layer);
        return;
      }

      if (
        !layer.feature ||
        !layer.feature.properties ||
        !layer.feature.geometry ||
        layer.feature.geometry.type !== "Point"
      ) {
        return;
      }

      if (arbolesConEventoTala.has(layer)) return;

      arbolesConEventoTala.add(layer);

      layer.on("click", (evento) => {
        L.DomEvent.stopPropagation(evento);

        const feature = layer.feature;
        const propiedades = feature.properties || {};
        const id = treeId(propiedades, 0);

        const indiceExistente = arbolesEnBuffer.findIndex(
          (f, i) => treeId(f.properties || {}, i) === id
        );

        // Si ya estaba en el escenario, se retira de él.
        if (indiceExistente >= 0) {
          arbolesEnBuffer.splice(indiceExistente, 1);
          idsARemover.delete(id);
        } else {
          // Si no estaba, se incorpora como árbol a talar.
          arbolesEnBuffer.push(feature);
          idsARemover.add(id);
        }

        // El escenario individual no debe actualizar un
        // registro de historial anterior de otro análisis.
        historialActualId = null;

        actualizarAnalisisTala();
      });
    });
  }

  // Buscar árboles dentro de un polígono o próximos a una línea.
  function seleccionarPorGeometria(geometria) {

    if (!arbolesData || !Array.isArray(arbolesData.features)) {
      alert("Los árboles todavía no han terminado de cargar.");
      return;
    }

    const seleccion = [];

    arbolesData.features.forEach((feature) => {

      if (
        !feature.geometry ||
        feature.geometry.type !== "Point"
      ) {
        return;
      }

      const punto = turf.point(feature.geometry.coordinates);

      let incluido = false;

      if (geometria.geometry.type === "Polygon") {
        incluido = turf.booleanPointInPolygon(punto, geometria);
      }

      if (geometria.geometry.type === "LineString") {
        const distancia = turf.pointToLineDistance(
          punto,
          geometria,
          { units: "meters" }
        );

        incluido = distancia <= DISTANCIA_LINEA_METROS;
      }

      if (incluido) {
        seleccion.push(feature);
      }
    });

    // El escenario pasa a contener únicamente los árboles
    // seleccionados por el dibujo recién realizado.
    arbolesEnBuffer = seleccion;

    // Todos los árboles del área o corredor quedan marcados
    // como remoción simulada.
    idsARemover = new Set(
      seleccion.map((feature, i) =>
        treeId(feature.properties || {}, i)
      )
    );

    // No sobrescribir un historial anterior.
    historialActualId = null;

    actualizarAnalisisTala();

    const tipo =
      geometria.geometry.type === "Polygon"
        ? "polígono"
        : "línea";

    alert(
      "Selección por " + tipo + " completada.\n\n" +
      "Árboles encontrados: " + seleccion.length + "\n" +
      "Árboles incluidos en la tala simulada: " + seleccion.length +
      (geometria.geometry.type === "LineString"
        ? "\nDistancia de selección: " + DISTANCIA_LINEA_METROS + " metros a cada lado."
        : "")
    );

    console.log("Simulación espacial de tala:", {
      geometria: tipo,
      arboles_seleccionados: seleccion.length,
      distancia_linea_m: DISTANCIA_LINEA_METROS
    });
  }

  // Al terminar un dibujo, analizar los árboles seleccionados.
  map.on(L.Draw.Event.CREATED, (evento) => {

    const dibujo = evento.layer;

    dibujosEscenarioTala.addLayer(dibujo);

    const geojson = dibujo.toGeoJSON();

    seleccionarPorGeometria(geojson);
  });

  // Detectar cuando Neon termine de cargar los árboles.
  // La consulta ya está iniciada por el código original.
  const esperarCargaArboles = setInterval(() => {

    if (
      arbolesData &&
      Array.isArray(arbolesData.features) &&
      arbolesData.features.length > 0
    ) {

      activarClicIndividualEnCapa(arbolesLayer);

      clearInterval(esperarCargaArboles);

      console.log(
        "Selección individual, línea y polígono activadas."
      );
    }

  }, 500);

  // Limpiar también los dibujos cuando se limpia el análisis.
  const botonLimpiar = document.getElementById("btnClear");

  if (botonLimpiar) {
    botonLimpiar.addEventListener("click", () => {
      dibujosEscenarioTala.clearLayers();
    });
  }

  // Permitir que el sistema de depuración consulte el módulo.
  window.canopySeleccionTala = {
    distanciaLineaMetros: DISTANCIA_LINEA_METROS,
    limpiarDibujos: () => dibujosEscenarioTala.clearLayers()
  };

})();
