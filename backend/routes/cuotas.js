const express = require('express');
const router = express.Router();
const Cuota = require('../models/Cuota');

// GET /api/cuotas
router.get('/', async (req, res) => {
  try {
    const cuotas = await Cuota.findAll();
    res.json(cuotas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/cuotas/reserva/:idReserva
router.get('/reserva/:idReserva', async (req, res) => {
  try {
    const cuotas = await Cuota.findAll({ where: { id_reserva: req.params.idReserva } });
    res.json(cuotas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/cuotas/:id
router.get('/:id', async (req, res) => {
  try {
    const cuota = await Cuota.findByPk(req.params.id);
    if (!cuota) return res.status(404).json({ error: 'Cuota no encontrada' });
    res.json(cuota);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/cuotas
router.post('/', async (req, res) => {
  try {
    const nuevo = await Cuota.create(req.body);
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/cuotas/:id
router.put('/:id', async (req, res) => {
  try {
    const cuota = await Cuota.findByPk(req.params.id);
    if (!cuota) return res.status(404).json({ error: 'Cuota no encontrada' });
    await cuota.update(req.body);
    res.json(cuota);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/cuotas/:id
router.delete('/:id', async (req, res) => {
  try {
    await Cuota.destroy({ where: { id_cuota: req.params.id } });
    res.json({ mensaje: 'Cuota eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;