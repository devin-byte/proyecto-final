const express = require('express');
const router = express.Router();

const Favorito = require('../models/Favorito');

// GET /api/favoritos
router.get('/', async (req, res) => {
  try {
    const favoritos = await Favorito.findAll();
    res.json(favoritos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/favoritos/usuario/:usuario_id
router.get('/usuario/:usuario_id', async (req, res) => {
  try {
    const favoritos = await Favorito.findAll({ where: { usuario_id: req.params.usuario_id } });
    res.json(favoritos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/favoritos
router.post('/', async (req, res) => {
  try {
    const nuevo = await Favorito.create(req.body);
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/favoritos/:id
router.delete('/:id', async (req, res) => {
  try {
    await Favorito.destroy({ where: { id: req.params.id } });
    res.json({ mensaje: 'Favorito eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;