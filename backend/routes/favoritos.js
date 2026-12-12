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

// GET /api/favoritos/usuario/:idUsuario
router.get('/usuario/:idUsuario', async (req, res) => {
  try {
    const favoritos = await Favorito.findAll({ where: { id_usuario: req.params.idUsuario } });
    res.json(favoritos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/favoritos/:id
router.get('/:id', async (req, res) => {
  try {
    const favorito = await Favorito.findByPk(req.params.id);
    if (!favorito) return res.status(404).json({ error: 'Favorito no encontrado' });
    res.json(favorito);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/favoritos
router.post('/', async (req, res) => {
  try {
    const { id_usuario, id_propiedad } = req.body;

    const exist = await Favorito.findOne({ where: { id_usuario, id_propiedad } });
    if (exist) return res.status(400).json({ error: 'Ya está en favoritos' });

    const nuevo = await Favorito.create({ id_usuario, id_propiedad });
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/favoritos/:id
router.put('/:id', async (req, res) => {
  try {
    const favorito = await Favorito.findByPk(req.params.id);
    if (!favorito) return res.status(404).json({ error: 'Favorito no encontrado' });
    await favorito.update(req.body);
    res.json(favorito);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/favoritos/:id
router.delete('/:id', async (req, res) => {
  try {
    await Favorito.destroy({ where: { id_favorito: req.params.id } });
    res.json({ mensaje: 'Favorito eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;