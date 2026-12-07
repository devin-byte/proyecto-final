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

// GET /api/reservas/usuario/:usuario_id
router.get('/usuario/:usuario_id', async (req, res) => {
  try {
    const reservas = await Reserva.findAll({ where: { usuario_id: req.params.usuario_id } });
    res.json(reservas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/reservas
router.post('/', async (req, res) => {
  try {
    const nueva = await Reserva.create(req.body);
    res.status(201).json(nueva);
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

// DELETE /api/reservas/:id
router.delete('/:id', async (req, res) => {
  try {
    await Reserva.destroy({ where: { id: req.params.id } });
    res.json({ mensaje: 'Reserva eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;