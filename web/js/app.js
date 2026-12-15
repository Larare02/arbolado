/* ========== Idiomas (10) ========== */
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
    thermal_hint: "Capa LST ECOSTRESS como contexto térmico sobre el área de estudio.",
    layer_lst: "Mostrar LST",
    lst_on: "LST ECOSTRESS · contexto",
    lst_off: "LST: apagado",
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
    thermal_hint: "ECOSTRESS LST layer as thermal context over the study area.",
    layer_lst: "Show LST",
    lst_on: "ECOSTRESS LST · context",
    lst_off: "LST: off",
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
  hectares: "hectares",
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
  thermal_hint: "Couche LST ECOSTRESS en contexte thermique.",
  layer_lst: "Afficher LST",
  lst_on: "LST ECOSTRESS · contexte",
  lst_off: "LST: off",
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

I18N.pt = { ...I18N.en, tab_login: "Entrar", tab_register: "Criar conta", guest: "Convidado", enter: "Entrar", create: "Criar", help: "Guia", logout: "Sair", street: "Rua 3D", find_trees: "Buscar", clear: "Limpar", lang_title: "Idioma", chart_label: "Área de copa (m²)", layer_lst: "Mostrar LST", lst_on: "LST · contexto", lst_off: "LST: off" };
I18N.zh = { ...I18N.en, tab_login: "登录", tab_register: "注册", guest: "访客", enter: "进入", create: "创建", help: "指南", logout: "退出", street: "街景3D", find_trees: "查找", clear: "清除", lang_title: "语言", layer_lst: "显示LST" };
I18N.hi = { ...I18N.en, tab_login: "साइन इन", tab_register: "खाता बनाएँ", guest: "अतिथि", enter: "प्रवेश", help: "गाइड", logout: "लॉग आउट", street: "स्ट्रीट 3D", find_trees: "खोजें", clear: "साफ़", lang_title: "भाषा" };
I18N.ar = { ...I18N.en, tab_login: "تسجيل الدخول", tab_register: "إنشاء حساب", guest: "زائر", enter: "دخول", help: "دليل", logout: "خروج", street: "شارع 3D", find_trees: "بحث", clear: "مسح", lang_title: "اللغة" };
I18N.ru = { ...I18N.en, tab_login: "Вход", tab_register: "Регистрация", guest: "Гость", enter: "Войти", help: "Гид", logout: "Выйти", street: "Улица 3D", find_trees: "Найти", clear: "Очистить", lang_title: "Язык" };
I18N.de = { ...I18N.en, tab_login: "Anmelden", tab_register: "Konto erstellen", guest: "Gast", enter: "Eintritt", help: "Hilfe", logout: "Abmelden", street: "Straße 3D", find_trees: "Suchen", clear: "Löschen", lang_title: "Sprache" };
I18N.ja = { ...I18N.en, tab_login: "ログイン", tab_register: "登録", guest: "ゲスト", enter: "入る", help: "ガイド", logout: "ログアウト", street: "ストリート3D", find_trees: "検索", clear: "クリア", lang_title: "言語" };

let lang = localStorage.getItem("sig_lang") || "es";

function t(key) {
  return I18N[lang]?.[key] ?? I18N.en[key] ?? I18N.es[key] ?? key;
}

function fillLangSelects() {
  ["langSelect", "langSelectGate", "langSelectPanel"].forEach((id) => {
    const sel = document.getElementById(id);
    if (!sel) return;
    sel.innerHTML = LANGS.map((l) => `<option value="${l.code}">${l.label}</option>`).join("");
    sel.value = lang;
  });
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (typeof val === "string") el.innerHTML = val;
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

/* ========== Auth ========== */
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

/* ========== Mapa + LST PNG (nombre real en GitHub: LST_ZA_.png) ========== */
const LST_PNG = "data/temp_celsius.png";
const LST_BOUNDS = [
  [7.071087, -73.171462],
  [7.183160, -73.093539]
];
const CENTER = [7.125, -73.119];

const basemaps = {
  osm: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© OSM" }),
  hot: L.tileLayer("https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© HOT" }),
  cyclosm: L.tileLayer("https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "© CyclOSM" }),
  esri_imagery: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "© Esri" }),
  esri_topo: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "© Esri" }),
  esri_streets: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", { maxZoom: 19, attribution: "© Esri" }),
  opentopo: L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", { maxZoom: 17, attribution: "© OpenTopo" })
};

const map = L.map("map", { center: CENTER, zoom: 14 });
let currentBasemap = basemaps.esri_imagery.addTo(map);
const arbolesLayer = L.layerGroup().addTo(map);
const bufferLayer = L.layerGroup().addTo(map);
const seleccionLayer = L.layerGroup().addTo(map);
let lstLayer = null;

let centerMarker = null;
let centerLatLng = null;
let arbolesData = null;
let arbolesEnBuffer = [];
let idsARemover = new Set();
let chartCopa = null;

function treeId(p, i) {
  return String(p.id_arbol ?? p.objectid ?? p.OBJECTID ?? `tmp-${i}`);
}
function radiusMeters() {
  const v = Number(document.getElementById("bufferValue").value);
  const u = document.getElementById("bufferUnit").value;
  if (!v || v <= 0) return null;
  return u === "m" ? v : Math.sqrt((v * 10000) / Math.PI);
}
function popupHtml(p) {
  return `<strong>${fixText(p.nom_comun) || "Tree"}</strong><br/>${fixText(p.nom_cient) || "—"}<br/>ID: ${
    p.id_arbol || p.objectid || "—"
  }<br/>${p.area_copa_m2 != null ? Number(p.area_copa_m2).toFixed(1) + " m²" : "—"}`;
}
function featuresInBuffer(latlng, r) {
  if (!arbolesData?.features) return [];
  return arbolesData.features.filter((f) => {
    if (f.geometry?.type !== "Point") return false;
    const [lng, lat] = f.geometry.coordinates;
    return map.distance(latlng, L.latLng(lat, lng)) <= r;
  });
}

function actualizarGrafico(a, b) {
  const ctx = document.getElementById("chartCopa");
  if (!ctx || typeof Chart === "undefined") return;
  const tipo = document.getElementById("chartType").value || "bar";
  if (chartCopa) chartCopa.destroy();
  chartCopa = new Chart(ctx, {
    type: tipo,
    data: {
      labels: [t("before"), t("after")],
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
        legend: { display: true, labels: { color: "#c5d0dc" } },
        title: { display: true, text: t("chart_label"), color: "#e8eef4" },
        tooltip: {
          callbacks: {
            label: (c) => `${Number(c.raw).toFixed(1)} m²`
          }
        }
      },
      scales:
        tipo === "doughnut"
          ? {}
          : {
              y: {
                beginAtZero: true,
                title: { display: true, text: "m²", color: "#9aa8b8" },
                ticks: { color: "#9aa8b8" },
                grid: { color: "#2a3645" }
              },
              x: { ticks: { color: "#9aa8b8" }, grid: { color: "#2a3645" } }
            }
    }
  });
}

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
      .bindPopup(popupHtml(p) + `<br/><em>${marcado ? t("marked") : t("kept")}</em>`)
      .addTo(seleccionLayer);
    m.on("click", (ev) => {
      L.DomEvent.stopPropagation(ev);
      if (idsARemover.has(id)) idsARemover.delete(id);
      else idsARemover.add(id);
      renderTreeList();
      recalcularEscenario();
    });
  });
}

function recalcularEscenario() {
  const nA = arbolesEnBuffer.length;
  const sA = arbolesEnBuffer.reduce((a, f) => a + (Number(f.properties?.area_copa_m2) || 0), 0);
  const quedan = arbolesEnBuffer.filter((f, i) => !idsARemover.has(treeId(f.properties || {}, i)));
  const nD = quedan.length;
  const sD = quedan.reduce((a, f) => a + (Number(f.properties?.area_copa_m2) || 0), 0);
  const pct = sA > 0 ? ((sD - sA) / sA) * 100 : 0;
  document.getElementById("statAntes").innerHTML = `<strong>${nA}</strong><br/>${sA.toFixed(1)} m²`;
  document.getElementById("statDespues").innerHTML = `<strong>${nD}</strong><br/>${sD.toFixed(1)} m²`;
  document.getElementById("statDelta").textContent = `Δ: ${nD - nA} · ${(sD - sA).toFixed(1)} m² (${pct.toFixed(1)} %)`;
  actualizarGrafico(sA, sD);
  pintarMarcadores();
}

function renderTreeList() {
  const box = document.getElementById("treeList");
  box.innerHTML = "";
  if (!arbolesEnBuffer.length) {
    box.innerHTML = `<div class="tree-item">${t("no_trees")}</div>`;
    return;
  }
  arbolesEnBuffer.forEach((f, i) => {
    const p = f.properties || {};
    const id = treeId(p, i);
    const div = document.createElement("div");
    div.className = "tree-item";
    div.innerHTML = `<input type="checkbox" id="t-${id}" data-id="${id}" ${
      idsARemover.has(id) ? "checked" : ""
    } />
      <label for="t-${id}"><strong>${fixText(p.nom_comun) || "Tree"}</strong><br/>${(
      Number(p.area_copa_m2) || 0
    ).toFixed(1)} m² · ${id}</label>`;
    box.appendChild(div);
  });
  box.querySelectorAll("input").forEach((chk) => {
    chk.addEventListener("change", () => {
      const id = chk.getAttribute("data-id");
      if (chk.checked) idsARemover.add(id);
      else idsARemover.delete(id);
      recalcularEscenario();
    });
  });
}

function actualizarRanking() {
  const top = [...arbolesEnBuffer]
    .sort((a, b) => (Number(b.properties?.area_copa_m2) || 0) - (Number(a.properties?.area_copa_m2) || 0))
    .slice(0, 5);
  const ol = document.getElementById("rankingList");
  ol.innerHTML = "";
  top.forEach((f) => {
    const p = f.properties || {};
    const li = document.createElement("li");
    li.textContent = `${fixText(p.nom_comun) || "Tree"} — ${(Number(p.area_copa_m2) || 0).toFixed(1)} m²`;
    ol.appendChild(li);
  });
}

let tourIndex = 0;
function placeTourCard(rect) {
  const card = document.getElementById("tourCard");
  let top = rect ? rect.bottom + 12 : 100;
  let left = rect ? Math.min(rect.left, window.innerWidth - 420) : 24;
  if (left < 8) left = 8;
  if (top + 160 > window.innerHeight) top = Math.max(8, (rect?.top || 120) - 160);
  card.style.top = top + "px";
  card.style.left = left + "px";
}
function showTour(i) {
  const steps = t("tour");
  if (!Array.isArray(steps)) return;
  tourIndex = Math.max(0, Math.min(i, steps.length - 1));
  const step = steps[tourIndex];
  document.getElementById("tour").classList.remove("hidden");
  document.getElementById("tourStep").textContent = `${tourIndex + 1} / ${steps.length}`;
  document.getElementById("tourTitle").textContent = step.title;
  document.getElementById("tourText").textContent = step.text;
  document.getElementById("tourPrev").disabled = tourIndex === 0;
  document.getElementById("tourNext").textContent = tourIndex === steps.length - 1 ? t("done") : t("next");
  const spot = document.getElementById("tourSpot");
  let rect = null;
  if (step.el) {
    const el = document.querySelector(`[data-tour="${step.el}"]`);
    if (el) {
      el.scrollIntoView({ block: "nearest" });
      rect = el.getBoundingClientRect();
      spot.style.display = "block";
      spot.style.top = rect.top - 8 + "px";
      spot.style.left = rect.left - 8 + "px";
      spot.style.width = rect.width + 16 + "px";
      spot.style.height = rect.height + 16 + "px";
    } else spot.style.display = "none";
  } else spot.style.display = "none";
  requestAnimationFrame(() => placeTourCard(rect || { top: 90, bottom: 90, left: 24 }));
}
function startTour() {
  showTour(0);
}
function hideTour() {
  document.getElementById("tour").classList.add("hidden");
  localStorage.setItem("sig_tour_done", "1");
}

/* Events */
document.getElementById("tabLogin").onclick = () => switchAuthTab("login");
document.getElementById("tabRegister").onclick = () => switchAuthTab("register");

document.getElementById("btnRegister").onclick = () => {
  const name = document.getElementById("regName").value.trim();
  const user = document.getElementById("regUser").value.trim().toLowerCase();
  const pass = document.getElementById("regPass").value;
  const pass2 = document.getElementById("regPass2").value;
  if (!name || !user || !pass || !pass2) return showAuthMsg(t("err_empty"));
  if (pass.length < 4) return showAuthMsg(t("err_short"));
  if (pass !== pass2) return showAuthMsg(t("err_pass_match"));
  const users = getUsers();
  if (users.some((u) => u.user === user)) return showAuthMsg(t("err_exists"));
  users.push({ user, name, pass, created: new Date().toISOString() });
  saveUsers(users);
  showAuthMsg(t("ok_register"), true);
  switchAuthTab("login");
  document.getElementById("loginUser").value = user;
};

document.getElementById("btnLogin").onclick = () => {
  const user = document.getElementById("loginUser").value.trim().toLowerCase();
  const pass = document.getElementById("loginPass").value;
  if (!user || !pass) return showAuthMsg(t("err_empty"));
  const found = getUsers().find((u) => u.user === user && u.pass === pass);
  if (!found) return showAuthMsg(t("err_login"));
  setSession({ user: found.user, name: found.name });
  showApp(true);
  if (!localStorage.getItem("sig_tour_done")) startTour();
};

document.getElementById("btnGuest").onclick = () => {
  setSession({ user: "guest", name: "Guest" });
  showApp(true);
};
document.getElementById("btnLogout").onclick = () => {
  localStorage.removeItem("sig_user");
  showApp(false);
};
document.getElementById("loginPass").onkeydown = (e) => {
  if (e.key === "Enter") document.getElementById("btnLogin").click();
};

["langSelect", "langSelectGate", "langSelectPanel"].forEach((id) => {
  document.getElementById(id)?.addEventListener("change", (e) => setLang(e.target.value));
});

document.getElementById("basemapSelect").onchange = (e) => {
  map.removeLayer(currentBasemap);
  currentBasemap = basemaps[e.target.value].addTo(map);
};

map.on("click", (e) => {
  centerLatLng = e.latlng;
  document.getElementById("centerCoords").value = `${e.latlng.lat.toFixed(6)}, ${e.latlng.lng.toFixed(6)}`;
  if (centerMarker) centerMarker.setLatLng(e.latlng);
  else centerMarker = L.marker(e.latlng).addTo(map);
});

document.getElementById("btnBuffer").onclick = () => {
  if (!centerLatLng) return alert(t("need_center"));
  const r = radiusMeters();
  if (!r) return alert(t("bad_radius"));
  bufferLayer.clearLayers();
  L.circle(centerLatLng, { radius: r, color: "#e8590c", weight: 2, fillOpacity: 0.12 }).addTo(bufferLayer);
  arbolesEnBuffer = featuresInBuffer(centerLatLng, r);
  idsARemover = new Set();
  renderTreeList();
  actualizarRanking();
  recalcularEscenario();
};

document.getElementById("btnAll").onclick = () => {
  arbolesEnBuffer.forEach((f, i) => idsARemover.add(treeId(f.properties || {}, i)));
  renderTreeList();
  recalcularEscenario();
};
document.getElementById("btnNone").onclick = () => {
  idsARemover.clear();
  renderTreeList();
  recalcularEscenario();
};
document.getElementById("chartType").onchange = () => recalcularEscenario();

document.getElementById("btnClear").onclick = () => {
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

document.getElementById("chkArboles").onchange = (e) => {
  if (e.target.checked) arbolesLayer.addTo(map);
  else map.removeLayer(arbolesLayer);
};
document.getElementById("chkBuffer").onchange = (e) => {
  if (e.target.checked) bufferLayer.addTo(map);
  else map.removeLayer(bufferLayer);
};

document.getElementById("chkLst").onchange = (e) => {
  const info = document.getElementById("lstInfo");
  if (e.target.checked) {
    if (lstLayer) {
      map.removeLayer(lstLayer);
      lstLayer = null;
    }
    lstLayer = L.imageOverlay(LST_PNG, LST_BOUNDS, {
      opacity: 0.8,
      interactive: false,
      zIndex: 500
    }).addTo(map);
    lstLayer.bringToFront();
    map.fitBounds(LST_BOUNDS, { padding: [20, 20] });
    if (info) info.textContent = t("lst_on");
  } else {
    if (lstLayer) {
      map.removeLayer(lstLayer);
      lstLayer = null;
    }
    if (info) info.textContent = t("lst_off");
  }
};

document.getElementById("btnStreet").onclick = () => {
  if (!centerLatLng) return alert(t("need_center"));
  window.open(
    `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${centerLatLng.lat},${centerLatLng.lng}`,
    "_blank"
  );
};

document.getElementById("btnExport").onclick = async () => {
  const fmt = document.getElementById("exportFormat").value;
  if (fmt === "csv") {
    if (!arbolesEnBuffer.length) return alert(t("no_trees_export"));
    const header = "id_arbol,nom_comun,area_copa_m2,a_talar";
    const rows = arbolesEnBuffer.map((f, i) => {
      const p = f.properties || {};
      const id = treeId(p, i);
      const nom = String(fixText(p.nom_comun) || "").replaceAll('"', '""');
      return `"${id}","${nom}","${p.area_copa_m2 ?? ""}","${idsARemover.has(id) ? "yes" : "no"}"`;
    });
    const blob = new Blob(["\uFEFF" + header + "\n" + rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "arboles_buffer.csv";
    a.click();
    URL.revokeObjectURL(a.href);
    return;
  }
  if (fmt === "geojson") {
    if (!arbolesEnBuffer.length) return alert(t("no_trees_export"));
    const blob = new Blob([JSON.stringify({ type: "FeatureCollection", features: arbolesEnBuffer }, null, 2)], {
      type: "application/geo+json"
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "arboles_buffer.geojson";
    a.click();
    URL.revokeObjectURL(a.href);
    return;
  }
  if (fmt === "png_chart") {
    if (!chartCopa) return alert(t("need_chart"));
    const a = document.createElement("a");
    a.href = chartCopa.toBase64Image("image/png", 1);
    a.download = "grafico_copa.png";
    a.click();
    return;
  }
  if (fmt === "png_map") {
    try {
      if (typeof html2canvas === "undefined") return alert("html2canvas no cargó");
      const canvas = await html2canvas(document.getElementById("map"), {
        useCORS: true,
        allowTaint: true,
        logging: false
      });
      const a = document.createElement("a");
      a.href = canvas.toDataURL("image/png");
      a.download = "mapa.png";
      a.click();
    } catch (err) {
      alert("No se pudo capturar el mapa (CORS). Usa CSV o captura manual (Win+Shift+S).");
      console.error(err);
    }
  }
};

document.getElementById("btnHelp").onclick = startTour;
document.getElementById("tourSkip").onclick = hideTour;
document.getElementById("tourPrev").onclick = () => showTour(tourIndex - 1);
document.getElementById("tourNext").onclick = () => {
  const steps = t("tour");
  if (tourIndex >= steps.length - 1) hideTour();
  else showTour(tourIndex + 1);
};

applyI18n();
switchAuthTab("login");
showApp(isLogged());

fetch("data/arboles_muestra.geojson")
  .then((r) => {
    if (!r.ok) throw new Error("no geojson");
    return r.json();
  })
  .then((g) => {
    arbolesData = g;
    L.geoJSON(g, {
      pointToLayer: (f, ll) =>
        L.circleMarker(ll, { radius: 4, color: "#1f6b4a", fillColor: "#3f9b6a", fillOpacity: 0.85 }),
      onEachFeature: (f, layer) => layer.bindPopup(popupHtml(f.properties || {}))
    }).addTo(arbolesLayer);
  })
  .catch(() => console.info("Falta data/arboles_muestra.geojson"));