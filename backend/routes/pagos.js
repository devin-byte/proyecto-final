const express = require('express');
const router = express.Router();
const Pago = require('../models/Pago');

// GET /api/pagos
router.get('/', async (req, res) => {
  try {
    const pagos = await Pago.findAll();
    res.json(pagos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/pagos/cuota/:idCuota
router.get('/cuota/:idCuota', async (req, res) => {
  try {
    const pagos = await Pago.findAll({ where: { id_cuota: req.params.idCuota } });
    res.json(pagos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/pagos/:id
router.get('/:id', async (req, res) => {
  try {
    const pago = await Pago.findByPk(req.params.id);
    if (!pago) return res.status(404).json({ error: 'Pago no encontrado' });
    res.json(pago);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/pagos
router.post('/', async (req, res) => {
  try {
    const nuevo = await Pago.create(req.body);
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/pagos/:id
router.put('/:id', async (req, res) => {
  try {
    const pago = await Pago.findByPk(req.params.id);
    if (!pago) return res.status(404).json({ error: 'Pago no encontrado' });
    await pago.update(req.body);
    res.json(pago);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/pagos/:id
router.delete('/:id', async (req, res) => {
  try {
    await Pago.destroy({ where: { id_pago: req.params.id } });
    res.json({ mensaje: 'Pago eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;