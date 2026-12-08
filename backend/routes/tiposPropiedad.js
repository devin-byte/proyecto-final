const express = require('express');
const router = express.Router();

const TipoPropiedad = require('../models/TipoPropiedad');

// Obtener todos los tipos de propiedad
router.get('/', async (req, res) => {
    try {
        const tipos = await TipoPropiedad.findAll();

        res.json(tipos);

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los tipos de propiedad',
            error: error.message
        });
    }
});

// Registrar un tipo de propiedad
router.post('/', async (req, res) => {
    try {
        const { nombre_tipo } = req.body;

        if (!nombre_tipo) {
            return res.status(400).json({
                mensaje: 'Ingrese el nombre del tipo de propiedad'
            });
        }

        const tipoExistente = await TipoPropiedad.findOne({
            where: { nombre_tipo }
        });

        if (tipoExistente) {
            return res.status(400).json({
                mensaje: 'Este tipo de propiedad ya existe'
            });
        }

        const nuevoTipo = await TipoPropiedad.create({
            nombre_tipo
        });

        res.status(201).json({
            mensaje: 'Tipo de propiedad registrado correctamente',
            tipo: nuevoTipo
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar el tipo de propiedad',
            error: error.message
        });
    }
});

// Editar un tipo de propiedad
router.put('/:id', async (req, res) => {
    try {
        const { nombre_tipo } = req.body;

        const tipo = await TipoPropiedad.findByPk(req.params.id);

        if (!tipo) {
            return res.status(404).json({
                mensaje: 'Tipo de propiedad no encontrado'
            });
        }

        if (!nombre_tipo) {
            return res.status(400).json({
                mensaje: 'Ingrese el nuevo nombre'
            });
        }

        const tipoExistente = await TipoPropiedad.findOne({
            where: { nombre_tipo }
        });

        if (tipoExistente && tipoExistente.id_tipo !== tipo.id_tipo) {
            return res.status(400).json({
                mensaje: 'Este tipo de propiedad ya existe'
            });
        }

        await tipo.update({ nombre_tipo });

        res.json({
            mensaje: 'Tipo de propiedad actualizado correctamente',
            tipo
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el tipo de propiedad',
            error: error.message
        });
    }
});

// Eliminar un tipo de propiedad
router.delete('/:id', async (req, res) => {
    try {
        const tipo = await TipoPropiedad.findByPk(req.params.id);

        if (!tipo) {
            return res.status(404).json({
                mensaje: 'Tipo de propiedad no encontrado'
            });
        }

        await tipo.destroy();

        res.json({
            mensaje: 'Tipo de propiedad eliminado correctamente'
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al eliminar el tipo de propiedad',
            error: error.message
        });
    }
});

module.exports = router;