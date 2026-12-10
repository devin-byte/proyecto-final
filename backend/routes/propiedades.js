const express = require('express');
const router = express.Router();

const Propiedad = require('../models/Propiedad');
const TipoPropiedad = require('../models/TipoPropiedad');

// Obtener todas las propiedades
router.get('/', async (req, res) => {
    try {
        const propiedades = await Propiedad.findAll({
            include: [{
                model: TipoPropiedad,
                attributes: ['nombre_tipo']
            }]
        });

        res.json(propiedades);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener las propiedades',
            error: error.message
        });
    }
});

// Obtener una propiedad por ID
router.get('/:id', async (req, res) => {
    try {
        const propiedad = await Propiedad.findByPk(req.params.id, {
            include: [{
                model: TipoPropiedad,
                attributes: ['nombre_tipo']
            }]
        });

        if (!propiedad) {
            return res.status(404).json({
                mensaje: 'Propiedad no encontrada'
            });
        }

        res.json(propiedad);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener la propiedad',
            error: error.message
        });
    }
});

// Registrar una propiedad
router.post('/', async (req, res) => {
    try {
        const {
            id_tipo,
            id_usuario,
            titulo,
            descripcion,
            precio,
            ubicacion,
            direccion,
            habitaciones,
            banos,
            area,
            imagen_url
        } = req.body;

        if (!id_tipo || !id_usuario || !titulo || !precio || !ubicacion) {
            return res.status(400).json({
                mensaje: 'Complete los campos obligatorios'
            });
        }

        const nuevaPropiedad = await Propiedad.create({
            id_tipo,
            id_usuario,
            titulo,
            descripcion,
            precio,
            ubicacion,
            direccion,
            habitaciones,
            banos,
            area,
            imagen_url
        });

        res.status(201).json({
            mensaje: 'Propiedad registrada correctamente',
            propiedad: nuevaPropiedad
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar la propiedad',
            error: error.message
        });
    }
});

// Editar una propiedad
router.put('/:id', async (req, res) => {
    try {
        const propiedad = await Propiedad.findByPk(req.params.id);

        if (!propiedad) {
            return res.status(404).json({
                mensaje: 'Propiedad no encontrada'
            });
        }

        const {
            id_tipo,
            titulo,
            descripcion,
            precio,
            ubicacion,
            direccion,
            habitaciones,
            banos,
            area,
            imagen_url,
            estado
        } = req.body;

        await propiedad.update({
            id_tipo,
            titulo,
            descripcion,
            precio,
            ubicacion,
            direccion,
            habitaciones,
            banos,
            area,
            imagen_url,
            estado
        });

        res.json({
            mensaje: 'Propiedad actualizada correctamente',
            propiedad
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar la propiedad',
            error: error.message
        });
    }
});

// Eliminar una propiedad
router.delete('/:id', async (req, res) => {
    try {
        const propiedad = await Propiedad.findByPk(req.params.id);

        if (!propiedad) {
            return res.status(404).json({
                mensaje: 'Propiedad no encontrada'
            });
        }

        await propiedad.destroy();

        res.json({
            mensaje: 'Propiedad eliminada correctamente'
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar la propiedad',
            error: error.message
        });
    }
});

module.exports = router;