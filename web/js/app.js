const CENTER = [7.125, -73.119];
const START_ZOOM = 13;

const basemaps = {
  osm: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: "&copy; OpenStreetMap"
  }),
  hot: L.tileLayer("https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: "&copy; OpenStreetMap, HOT"
  }),
  cyclosm: L.tileLayer("https://{s}.tile-cyclosm.openstreetmap.fr/cyclosm/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: "&copy; OpenStreetMap, CyclOSM"
  }),
  esri_imagery: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 19, attribution: "Tiles &copy; Esri" }
  ),
  esri_topo: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 19, attribution: "Tiles &copy; Esri" }
  ),
  esri_streets: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    { maxZoom: 19, attribution: "Tiles &copy; Esri" }
  ),
  opentopo: L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
    maxZoom: 17, attribution: "&copy; OpenStreetMap, SRTM | OpenTopoMap"
  })
};

const map = L.map("map", { center: CENTER, zoom: START_ZOOM });
let currentBasemap = basemaps.osm.addTo(map);

const arbolesLayer = L.layerGroup().addTo(map);
const bufferLayer = L.layerGroup().addTo(map);
const seleccionLayer = L.layerGroup().addTo(map);

let centerMarker = null;
let centerLatLng = null;
let arbolesData = null;      // FeatureCollection
let arbolesEnBuffer = [];    // features

document.getElementById("basemapSelect").addEventListener("change", (e) => {
  const key = e.target.value;
  if (!basemaps[key]) return;
  map.removeLayer(currentBasemap);
  currentBasemap = basemaps[key].addTo(map);
});

map.on("click", (e) => {
  centerLatLng = e.latlng;
  document.getElementById("centerCoords").value =
    `${centerLatLng.lat.toFixed(6)}, ${centerLatLng.lng.toFixed(6)}`;
  if (centerMarker) centerMarker.setLatLng(centerLatLng);
  else centerMarker = L.marker(centerLatLng, { title: "Centro de obra" }).addTo(map);
});

function radiusMeters() {
  const value = Number(document.getElementById("bufferValue").value);
  const unit = document.getElementById("bufferUnit").value;
  if (!value || value <= 0) return null;
  if (unit === "m") return value;
  return Math.sqrt((value * 10000) / Math.PI); // ha → radio
}

function popupHtml(p) {
  return `
    <strong>${p.nom_comun || "Árbol"}</strong><br/>
    Científico: ${p.nom_cient || "—"}<br/>
    ID: ${p.id_arbol || p.objectid || "—"}<br/>
    Diam. copa: ${p.diam_copa ?? "—"} m<br/>
    Área copa: ${p.area_copa_m2 != null ? Number(p.area_copa_m2).toFixed(1) + " m²" : "—"}<br/>
    H total: ${p.h_total ?? "—"} m · DAP: ${p.dap ?? "—"}<br/>
    Barrio: ${p.barrio || "—"} · Comuna: ${p.comuna || "—"}
  `;
}

function featuresInBuffer(latlng, radiusM) {
  if (!arbolesData || !arbolesData.features) return [];
  return arbolesData.features.filter((f) => {
    if (!f.geometry || f.geometry.type !== "Point") return false;
    const [lng, lat] = f.geometry.coordinates;
    const d = map.distance(latlng, L.latLng(lat, lng));
    return d <= radiusM;
  });
}

function actualizarPanel(features) {
  arbolesEnBuffer = features;
  const n = features.length;
  const suma = features.reduce((acc, f) => acc + (Number(f.properties.area_copa_m2) || 0), 0);

  // Escenario: remover TODOS los del buffer
  const nDesp = 0;
  const sumaDesp = 0;
  const dN = nDesp - n;
  const dA = sumaDesp - suma;
  const pct = n > 0 ? ((dA / (suma || 1)) * 100) : 0;

  document.getElementById("statAntes").innerHTML =
    `<strong>${n}</strong> árboles<br/>${suma.toFixed(1)} m² copa`;
  document.getElementById("statDespues").innerHTML =
    `<strong>${nDesp}</strong> árboles<br/>${sumaDesp.toFixed(1)} m² copa`;
  document.getElementById("statDelta").textContent =
    `Δ: ${dN} árboles · ${dA.toFixed(1)} m² copa (${pct.toFixed(1)} %)`;

  const top = [...features]
    .sort((a, b) => (Number(b.properties.area_copa_m2) || 0) - (Number(a.properties.area_copa_m2) || 0))
    .slice(0, 5);

  const ol = document.getElementById("rankingList");
  ol.innerHTML = "";
  if (!top.length) {
    ol.innerHTML = "<li>Sin árboles en el buffer (¿cargó el GeoJSON?)</li>";
    return;
  }
  top.forEach((f) => {
    const p = f.properties;
    const li = document.createElement("li");
    li.textContent = `${p.nom_comun || "Árbol"} — ${(Number(p.area_copa_m2) || 0).toFixed(1)} m²`;
    ol.appendChild(li);
  });
}

function resaltarSeleccion(features) {
  seleccionLayer.clearLayers();
  features.forEach((f) => {
    const [lng, lat] = f.geometry.coordinates;
    L.circleMarker([lat, lng], {
      radius: 6, color: "#e8590c", weight: 2, fillColor: "#ffb38a", fillOpacity: 0.9
    })
      .bindPopup(popupHtml(f.properties || {}))
      .addTo(seleccionLayer);
  });
}

document.getElementById("btnBuffer").addEventListener("click", () => {
  if (!centerLatLng) {
    alert("Haz clic en el mapa para definir el centro.");
    return;
  }
  const r = radiusMeters();
  if (!r) {
    alert("Indica un radio válido.");
    return;
  }

  bufferLayer.clearLayers();
  L.circle(centerLatLng, {
    radius: r, color: "#e8590c", weight: 2, fillColor: "#e8590c", fillOpacity: 0.15
  }).addTo(bufferLayer);

  const feats = featuresInBuffer(centerLatLng, r);
  actualizarPanel(feats);
  resaltarSeleccion(feats);

  map.fitBounds(centerLatLng.toBounds(r * 2));
});

document.getElementById("btnClear").addEventListener("click", () => {
  bufferLayer.clearLayers();
  seleccionLayer.clearLayers();
  if (centerMarker) {
    map.removeLayer(centerMarker);
    centerMarker = null;
  }
  centerLatLng = null;
  arbolesEnBuffer = [];
  document.getElementById("centerCoords").value = "";
  document.getElementById("statAntes").textContent = "—";
  document.getElementById("statDespues").textContent = "—";
  document.getElementById("statDelta").textContent = "Δ: —";
  document.getElementById("rankingList").innerHTML = "";
});

document.getElementById("chkArboles").addEventListener("change", (e) => {
  if (e.target.checked) arbolesLayer.addTo(map);
  else map.removeLayer(arbolesLayer);
});
document.getElementById("chkBuffer").addEventListener("change", (e) => {
  if (e.target.checked) bufferLayer.addTo(map);
  else map.removeLayer(bufferLayer);
});

document.getElementById("btnCsv").addEventListener("click", () => {
  if (!arbolesEnBuffer.length) {
    alert("No hay árboles en el buffer actual.");
    return;
  }
  const cols = ["id_arbol","objectid","nom_comun","nom_cient","diam_copa","area_copa_m2","h_total","dap","barrio","comuna"];
  const lines = [cols.join(",")];
  arbolesEnBuffer.forEach((f) => {
    const p = f.properties || {};
    const row = cols.map((c) => {
      const v = p[c] ?? p[c.toUpperCase()] ?? "";
      const s = String(v).replaceAll('"','""');
      return `"${s}"`;
    });
    lines.push(row.join(","));
  });
  const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "arboles_buffer.csv";
  a.click();
  URL.revokeObjectURL(url);
});

// Cargar GeoJSON
fetch("data/arboles_muestra.geojson")
  .then((r) => {
    if (!r.ok) throw new Error("Sin GeoJSON");
    return r.json();
  })
  .then((geojson) => {
    arbolesData = geojson;
    L.geoJSON(geojson, {
      pointToLayer: (feature, latlng) =>
        L.circleMarker(latlng, {
          radius: 4, color: "#2f6f4e", weight: 1, fillColor: "#3f9b6a", fillOpacity: 0.85
        }),
      onEachFeature: (feature, layer) => {
        layer.bindPopup(popupHtml(feature.properties || {}));
      }
    }).addTo(arbolesLayer);
  })
  .catch(() => {
    console.info("Falta web/data/arboles_muestra.geojson");
    document.getElementById("statAntes").textContent = "Sin capa de árboles";
  });