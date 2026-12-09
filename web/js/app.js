// Centro aproximado de Bucaramanga
const CENTER = [7.125, -73.119];
const START_ZOOM = 13;

// --- Mapas base ---
const basemaps = {
  osm: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "&copy; OpenStreetMap"
  }),
  carto_light: L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    {
      maxZoom: 20,
      attribution: "&copy; OpenStreetMap, &copy; CARTO"
    }
  ),
  carto_dark: L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    {
      maxZoom: 20,
      attribution: "&copy; OpenStreetMap, &copy; CARTO"
    }
  ),
  esri_imagery: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri"
    }
  ),
  esri_topo: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri"
    }
  ),
  esri_streets: L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 19,
      attribution: "Tiles &copy; Esri"
    }
  ),
  opentopo: L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
    maxZoom: 17,
    attribution: "&copy; OpenStreetMap, SRTM | OpenTopoMap"
  })
};

const map = L.map("map", {
  center: CENTER,
  zoom: START_ZOOM,
  zoomControl: true
});

// Base inicial
let currentBasemap = basemaps.osm.addTo(map);

// Capas de trabajo
const arbolesLayer = L.layerGroup().addTo(map);
const bufferLayer = L.layerGroup().addTo(map);

let centerMarker = null;
let centerLatLng = null;

// --- Selector de basemap ---
document.getElementById("basemapSelect").addEventListener("change", (e) => {
  const key = e.target.value;
  if (!basemaps[key]) return;
  map.removeLayer(currentBasemap);
  currentBasemap = basemaps[key].addTo(map);
});

// --- Clic en mapa: centro de obra ---
map.on("click", (e) => {
  centerLatLng = e.latlng;
  document.getElementById("centerCoords").value =
    `${centerLatLng.lat.toFixed(6)}, ${centerLatLng.lng.toFixed(6)}`;

  if (centerMarker) {
    centerMarker.setLatLng(centerLatLng);
  } else {
    centerMarker = L.marker(centerLatLng, { title: "Centro de obra" }).addTo(map);
  }
});

// --- Buffer ---
function radiusMeters() {
  const value = Number(document.getElementById("bufferValue").value);
  const unit = document.getElementById("bufferUnit").value;
  if (!value || value <= 0) return null;

  if (unit === "m") return value;

  // hectáreas → radio de un círculo de esa área: A = π r² => r = sqrt(A/π)
  // 1 ha = 10 000 m²
  const areaM2 = value * 10000;
  return Math.sqrt(areaM2 / Math.PI);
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
    radius: r,
    color: "#e8590c",
    weight: 2,
    fillColor: "#e8590c",
    fillOpacity: 0.15
  }).addTo(bufferLayer);

  map.fitBounds(L.latLngBounds(centerLatLng.toBounds(r * 2)));
});

document.getElementById("btnClear").addEventListener("click", () => {
  bufferLayer.clearLayers();
  if (centerMarker) {
    map.removeLayer(centerMarker);
    centerMarker = null;
  }
  centerLatLng = null;
  document.getElementById("centerCoords").value = "";
});

// --- Toggles de capas ---
document.getElementById("chkArboles").addEventListener("change", (e) => {
  if (e.target.checked) arbolesLayer.addTo(map);
  else map.removeLayer(arbolesLayer);
});

document.getElementById("chkBuffer").addEventListener("change", (e) => {
  if (e.target.checked) bufferLayer.addTo(map);
  else map.removeLayer(bufferLayer);
});

// --- Cargar GeoJSON de muestra (si existe) ---
fetch("data/arboles_muestra.geojson")
  .then((r) => {
    if (!r.ok) throw new Error("Sin GeoJSON de muestra todavía");
    return r.json();
  })
  .then((geojson) => {
    const layer = L.geoJSON(geojson, {
      pointToLayer: (feature, latlng) =>
        L.circleMarker(latlng, {
          radius: 4,
          color: "#2f6f4e",
          weight: 1,
          fillColor: "#3f9b6a",
          fillOpacity: 0.85
        }),
      onEachFeature: (feature, layer) => {
        const p = feature.properties || {};
        const html = `
          <strong>${p.nom_comun || p.Nom_comun || "Árbol"}</strong><br/>
          ID: ${p.id_arbol || p.OBJECTID || "—"}<br/>
          Diam. copa: ${p.diam_copa ?? "—"} m<br/>
          Área copa: ${p.area_copa_m2 != null ? Number(p.area_copa_m2).toFixed(1) + " m²" : "—"}
        `;
        layer.bindPopup(html);
      }
    });
    layer.addTo(arbolesLayer);
  })
  .catch(() => {
    console.info(
      "No se encontró web/data/arboles_muestra.geojson. El mapa base y el buffer igual funcionan."
    );
  });