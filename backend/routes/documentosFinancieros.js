const express = require('express');
const router = express.Router();
const DocumentoFinanciero = require('../models/DocumentoFinanciero');

// GET /api/documentos-financieros
router.get('/', async (req, res) => {
  try {
    const documentos = await DocumentoFinanciero.findAll();
    res.json(documentos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/documentos-financieros/pago/:idPago
router.get('/pago/:idPago', async (req, res) => {
  try {
    const documentos = await DocumentoFinanciero.findAll({ where: { id_pago: req.params.idPago } });
    res.json(documentos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/documentos-financieros/:id
router.get('/:id', async (req, res) => {
  try {
    const documento = await DocumentoFinanciero.findByPk(req.params.id);
    if (!documento) return res.status(404).json({ error: 'Documento no encontrado' });
    res.json(documento);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/documentos-financieros
router.post('/', async (req, res) => {
  try {
    const nuevo = await DocumentoFinanciero.create(req.body);
    res.status(201).json(nuevo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/documentos-financieros/:id
router.put('/:id', async (req, res) => {
  try {
    const documento = await DocumentoFinanciero.findByPk(req.params.id);
    if (!documento) return res.status(404).json({ error: 'Documento no encontrado' });
    await documento.update(req.body);
    res.json(documento);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/documentos-financieros/:id
router.delete('/:id', async (req, res) => {
  try {
    await DocumentoFinanciero.destroy({ where: { id_documento: req.params.id } });
    res.json({ mensaje: 'Documento eliminado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;