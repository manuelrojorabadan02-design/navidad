const express = require('express');
const path = require('path');
const { Pool } = require('pg');
const cors = require('cors');

const PORT = process.env.PORT || 3000;
const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_PORT = process.env.DB_PORT || 5432;
const DB_USER = process.env.DB_USER || 'christmas_user';
const DB_PASSWORD = process.env.DB_PASSWORD || 'changeme123';
const DB_NAME = process.env.DB_NAME || 'christmas_db';

const pool = new Pool({
  host: DB_HOST,
  port: DB_PORT,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
});

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

// API: listar regalos
app.get('/api/regalos', async (req, res) => {
  try {
    const result = await pool.query('SELECT id, nombre, descripcion, precio, destinatario, fecha_entrega FROM regalos ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error('DB error', err);
    res.status(500).json({ error: 'Error al leer la base de datos' });
  }
});

// Salud
app.get('/health', (req, res) => res.send('ok'));

// fallback: serve index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
