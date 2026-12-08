const express = require('express');
const router = express.Router();
const Reserva = require('../models/Reserva');

// GET /api/reservas
router.get('/', async (req, res) => {
  try {
    const reservas = await Reserva.findAll();
    res.json(reservas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/reservas/usuario/:idUsuario
router.get('/usuario/:idUsuario', async (req, res) => {
  try {
    const reservas = await Reserva.findAll({ where: { id_usuario: req.params.idUsuario } });
    res.json(reservas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/reservas/propiedad/:idPropiedad
router.get('/propiedad/:idPropiedad', async (req, res) => {
  try {
    const reservas = await Reserva.findAll({ where: { id_propiedad: req.params.idPropiedad } });
    res.json(reservas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/reservas/:id
router.get('/:id', async (req, res) => {
  try {
    const reserva = await Reserva.findByPk(req.params.id);
    if (!reserva) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.json(reserva);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/reservas
router.post('/', async (req, res) => {
  try {
    const nuevo = await Reserva.create(req.body);
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/reservas/:id
router.put('/:id', async (req, res) => {
  try {
    const reserva = await Reserva.findByPk(req.params.id);
    if (!reserva) return res.status(404).json({ error: 'Reserva no encontrada' });
    await reserva.update(req.body);
    res.json(reserva);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/reservas/:id/estado
router.patch('/:id/estado', async (req, res) => {
  try {
    const { estado } = req.body;
    const reserva = await Reserva.findByPk(req.params.id);
    if (!reserva) return res.status(404).json({ error: 'Reserva no encontrada' });
    await reserva.update({ estado });
    res.json(reserva);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/reservas/:id
router.delete('/:id', async (req, res) => {
  try {
    await Reserva.destroy({ where: { id_reserva: req.params.id } });
    res.json({ mensaje: 'Reserva eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;