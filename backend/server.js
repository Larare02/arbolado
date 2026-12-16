
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 3000;

// =========================================================
// CONFIGURACIÓN GENERAL
// =========================================================

app.use(cors());
app.use(express.json({ limit: "10mb" }));

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || "Sig_Bucaramanga",
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl:
    process.env.DB_SSL === "true"
      ? { rejectUnauthorized: false }
      : false,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 15000
});

// =========================================================
// COMPROBAR CONEXIÓN CON POSTGRESQL / NEON
// =========================================================

app.get("/api/health", async (req, res) => {
  try {
    const resultado = await pool.query(`
      SELECT
        current_database() AS base_datos,
        NOW() AS fecha,
        current_user AS usuario
    `);

    res.json({
      ok: true,
      mensaje: "Conexión con PostgreSQL correcta",
      base_datos: resultado.rows[0].base_datos,
      usuario: resultado.rows[0].usuario,
      fecha: resultado.rows[0].fecha
    });

  } catch (error) {
    console.error("Error de conexión:", error);

    res.status(500).json({
      ok: false,
      error: error.message
    });
  }
});

// =========================================================
// COMPROBAR POSTGIS Y TRANSFORMACIÓN ESPACIAL
// =========================================================

app.get("/api/prueba-espacial", async (req, res) => {
  try {
    const resultado = await pool.query(`
      SELECT
        public.ST_SRID(geom) AS srid_origen,
        public.ST_AsText(
          public.ST_Transform(geom, 4326)
        ) AS coordenadas
      FROM arbolado.arboles
      WHERE geom IS NOT NULL
      LIMIT 1
    `);

    res.json({
      ok: true,
      mensaje: "Transformación espacial correcta",
      prueba: resultado.rows[0]
    });

  } catch (error) {
    console.error("Error en prueba espacial:", error);

    res.status(500).json({
      ok: false,
      error: error.message
    });
  }
});

// =========================================================
// CONSULTAR LOS 30.120 ÁRBOLES DE NEON COMO GEOJSON
// EPSG:9377 -> EPSG:4326
// =========================================================

app.get("/api/arboles", async (req, res) => {
  try {
    console.log("Solicitando árboles desde Neon...");

    const consulta = `
      SELECT
        json_build_object(
          'type', 'FeatureCollection',
          'features',
          COALESCE(
            json_agg(
              json_build_object(
                'type', 'Feature',
                'geometry',
                public.ST_AsGeoJSON(
                  public.ST_Transform(geom, 4326),
                  6
                )::json,
                'properties',
                json_build_object(
                  'id_arbol', id_arbol,
                  'num_plaqueta', num_plaqueta,
                  'comuna', comuna,
                  'barrio', barrio,
                  'tipo_indi', tipo_indi,
                  'nom_comun', nom_comun,
                  'nom_cient', nom_cient,
                  'h_total', h_total,
                  'h_copa', h_copa,
                  'diam_copa', diam_copa,
                  'dap', dap,
                  'rec_manejo', rec_manejo,
                  'area_copa_m2', area_copa_m2
                )
              )
              ORDER BY id_arbol
            ),
            '[]'::json
          )
        ) AS geojson
      FROM arbolado.arboles
      WHERE geom IS NOT NULL
        AND NOT public.ST_IsEmpty(geom)
    `;

    const resultado = await pool.query(consulta);

    const geojson = resultado.rows[0].geojson;

    res.set("Cache-Control", "public, max-age=300");

    res.json({
      ok: true,
      total: geojson.features.length,
      crs_origen: "EPSG:9377",
      crs_salida: "EPSG:4326",
      datos: geojson
    });

    console.log(
      `Árboles enviados correctamente: ${geojson.features.length}`
    );

  } catch (error) {
    console.error(
      "Error consultando los árboles:",
      error
    );

    res.status(500).json({
      ok: false,
      error: "No fue posible consultar los árboles de Neon.",
      detalle: error.message
    });
  }
});

// =========================================================
// GUARDAR UNA NUEVA BÚSQUEDA
// =========================================================

app.post("/api/historial", async (req, res) => {
  try {
    const {
      usuario,
      tipo_busqueda,
      latitud,
      longitud,
      radio_metros,
      arboles_encontrados,
      arboles_seleccionados_tala,
      area_copa_antes_m2,
      area_copa_despues_m2,
      perdida_copa_m2,
      porcentaje_perdida,
      observaciones
    } = req.body;

    const lat = Number(latitud);
    const lon = Number(longitud);
    const radio = Number(radio_metros);

    if (
      !Number.isFinite(lat) || lat < -90 || lat > 90 ||
      !Number.isFinite(lon) || lon < -180 || lon > 180 ||
      !Number.isFinite(radio) || radio <= 0
    ) {
      return res.status(400).json({
        error: "Coordenadas o radio no válidos."
      });
    }

    const consulta = `
      INSERT INTO canopy.historial_busquedas (
        usuario,
        tipo_busqueda,
        latitud,
        longitud,
        radio_metros,
        arboles_encontrados,
        arboles_seleccionados_tala,
        area_copa_antes_m2,
        area_copa_despues_m2,
        perdida_copa_m2,
        porcentaje_perdida,
        observaciones
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      RETURNING id_busqueda, fecha_busqueda
    `;

    const valores = [
      usuario || "invitado",
      tipo_busqueda || "buffer",
      lat,
      lon,
      radio,
      Number(arboles_encontrados) || 0,
      Number(arboles_seleccionados_tala) || 0,
      Number(area_copa_antes_m2) || 0,
      Number(area_copa_despues_m2) || 0,
      Number(perdida_copa_m2) || 0,
      Number(porcentaje_perdida) || 0,
      observaciones || null
    ];

    const resultado = await pool.query(consulta, valores);

    res.status(201).json({
      ok: true,
      mensaje: "Búsqueda guardada correctamente",
      ...resultado.rows[0]
    });

  } catch (error) {
    console.error("Error guardando búsqueda:", error.message);

    res.status(500).json({
      error: error.message
    });
  }
});

// =========================================================
// ACTUALIZAR ESCENARIO DE TALA
// =========================================================

app.put("/api/historial/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        error: "ID no válido."
      });
    }

    const {
      arboles_encontrados,
      arboles_seleccionados_tala,
      area_copa_antes_m2,
      area_copa_despues_m2,
      perdida_copa_m2,
      porcentaje_perdida
    } = req.body;

    const consulta = `
      UPDATE canopy.historial_busquedas
      SET
        arboles_encontrados = $1,
        arboles_seleccionados_tala = $2,
        area_copa_antes_m2 = $3,
        area_copa_despues_m2 = $4,
        perdida_copa_m2 = $5,
        porcentaje_perdida = $6
      WHERE id_busqueda = $7
      RETURNING *
    `;

    const valores = [
      Number(arboles_encontrados) || 0,
      Number(arboles_seleccionados_tala) || 0,
      Number(area_copa_antes_m2) || 0,
      Number(area_copa_despues_m2) || 0,
      Number(perdida_copa_m2) || 0,
      Number(porcentaje_perdida) || 0,
      id
    ];

    const resultado = await pool.query(consulta, valores);

    if (resultado.rowCount === 0) {
      return res.status(404).json({
        error: "No se encontró esa búsqueda."
      });
    }

    res.json({
      ok: true,
      mensaje: "Escenario actualizado",
      registro: resultado.rows[0]
    });

  } catch (error) {
    console.error("Error actualizando:", error.message);

    res.status(500).json({
      error: error.message
    });
  }
});

// =========================================================
// CONSULTAR HISTORIAL
// =========================================================

app.get("/api/historial", async (req, res) => {
  try {
    const resultado = await pool.query(`
      SELECT *
      FROM canopy.historial_busquedas
      ORDER BY fecha_busqueda DESC
      LIMIT 100
    `);

    res.json({
      ok: true,
      total: resultado.rowCount,
      registros: resultado.rows
    });

  } catch (error) {
    console.error("Error consultando historial:", error.message);

    res.status(500).json({
      error: error.message
    });
  }
});

// =========================================================
// INICIAR SERVIDOR
// =========================================================

app.listen(PORT, () => {
  console.log("------------------------------------");
  console.log(" CANOPY IMPACT - SERVIDOR ACTIVO");
  console.log("------------------------------------");
  console.log(`Puerto: ${PORT}`);
  console.log("Estado: /api/health");
  console.log("Prueba espacial: /api/prueba-espacial");
  console.log("Árboles: /api/arboles");
  console.log("Historial: /api/historial");
});
