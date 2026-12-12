const express = require('express');
const router = express.Router();
const Contacto = require('../models/Contacto');

// GET /api/contactos
router.get('/', async (req, res) => {
  try {
    const contactos = await Contacto.findAll();
    res.json(contactos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/contactos/usuario/:idUsuario
router.get('/usuario/:idUsuario', async (req, res) => {
  try {
    const contactos = await Contacto.findAll({ where: { id_usuario: req.params.idUsuario } });
    res.json(contactos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/contactos/propiedad/:idPropiedad
router.get('/propiedad/:idPropiedad', async (req, res) => {
  try {
    const contactos = await Contacto.findAll({ where: { id_propiedad: req.params.idPropiedad } });
    res.json(contactos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/contactos/:id
router.get('/:id', async (req, res) => {
  try {
    const contacto = await Contacto.findByPk(req.params.id);
    if (!contacto) return res.status(404).json({ error: 'Contacto no encontrado' });
    res.json(contacto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/contactos
router.post('/', async (req, res) => {
  try {
    const nuevo = await Contacto.create(req.body);
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/contactos/:id
router.put('/:id', async (req, res) => {
  try {
    const contacto = await Contacto.findByPk(req.params.id);
    if (!contacto) return res.status(404).json({ error: 'Contacto no encontrado' });
    await contacto.update(req.body);
    res.json(contacto);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/contactos/:id
router.delete('/:id', async (req, res) => {
  try {
    await Contacto.destroy({ where: { id_contacto: req.params.id } });
    res.json({ mensaje: 'Contacto eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;