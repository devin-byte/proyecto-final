const express = require('express');
const router = express.Router();
const ImagenPropiedad = require('../models/ImagenPropiedad');

// GET /api/imagenes-propiedad
router.get('/', async (req, res) => {
  try {
    const imagenes = await ImagenPropiedad.findAll();
    res.json(imagenes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/imagenes-propiedad/propiedad/:idPropiedad
router.get('/propiedad/:idPropiedad', async (req, res) => {
  try {
    const imagenes = await ImagenPropiedad.findAll({ where: { id_propiedad: req.params.idPropiedad } });
    res.json(imagenes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/imagenes-propiedad/:id
router.get('/:id', async (req, res) => {
  try {
    const imagen = await ImagenPropiedad.findByPk(req.params.id);
    if (!imagen) return res.status(404).json({ error: 'Imagen no encontrada' });
    res.json(imagen);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/imagenes-propiedad
router.post('/', async (req, res) => {
  try {
    const nuevo = await ImagenPropiedad.create(req.body);
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/imagenes-propiedad/:id
router.put('/:id', async (req, res) => {
  try {
    const imagen = await ImagenPropiedad.findByPk(req.params.id);
    if (!imagen) return res.status(404).json({ error: 'Imagen no encontrada' });
    await imagen.update(req.body);
    res.json(imagen);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/imagenes-propiedad/:id
router.delete('/:id', async (req, res) => {
  try {
    await ImagenPropiedad.destroy({ where: { id_imagen: req.params.id } });
    res.json({ mensaje: 'Imagen eliminada' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;