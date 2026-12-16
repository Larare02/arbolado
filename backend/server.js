
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración
app.use(cors());
app.use(express.json());

const pool = new Pool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  database: process.env.DB_NAME || "Sig_Bucaramanga",
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: process.env.DB_SSL === "true"
});

// Comprobar conexión con PostgreSQL
app.get("/api/health", async (req, res) => {
  try {
    const resultado = await pool.query(
      "SELECT current_database() AS base_datos, NOW() AS fecha"
    );

    res.json({
      ok: true,
      mensaje: "Conexión con PostgreSQL correcta",
      base_datos: resultado.rows[0].base_datos,
      fecha: resultado.rows[0].fecha
    });
  } catch (error) {
    console.error("Error de conexión:", error.message);
    res.status(500).json({
      ok: false,
      error: error.message
    });
  }
});

// Guardar una nueva búsqueda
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
    res.status(500).json({ error: error.message });
  }
});

// Actualizar el escenario cuando se seleccionan árboles para tala
app.put("/api/historial/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ error: "ID no válido." });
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
    res.status(500).json({ error: error.message });
  }
});

// Consultar historial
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
    res.status(500).json({ error: error.message });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log("------------------------------------");
  console.log(" CANOPY IMPACT - SERVIDOR ACTIVO");
  console.log("------------------------------------");
  console.log(`Servidor: http://localhost:${PORT}`);
  console.log(`Estado:   http://localhost:${PORT}/api/health`);
});
