const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');

const Usuario = require('../models/Usuario');
const Rol = require('../models/Rol');

// Obtener todos los usuarios
router.get('/', async (req, res) => {
    try {
        const usuarios = await Usuario.findAll({
            attributes: { exclude: ['contrasena'] }
        });

        res.json(usuarios);
    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al obtener los usuarios',
            error: error.message
        });
    }
});

// Registrar un usuario normal (Cliente)
router.post('/', async (req, res) => {
    try {
        const { nombres, apellidos, correo, contrasena, telefono } = req.body;

        if (!nombres || !apellidos || !correo || !contrasena) {
            return res.status(400).json({
                mensaje: 'Complete todos los campos obligatorios'
            });
        }

        const usuarioExistente = await Usuario.findOne({
            where: { correo }
        });

        if (usuarioExistente) {
            return res.status(400).json({
                mensaje: 'Este correo ya está registrado'
            });
        }

        const rolCliente = await Rol.findOne({
            where: { nombre_rol: 'Cliente' }
        });

        if (!rolCliente) {
            return res.status(400).json({
                mensaje: 'No se encontró el rol Cliente'
            });
        }

        const contrasenaCifrada = await bcrypt.hash(contrasena, 10);

        const nuevoUsuario = await Usuario.create({
            id_rol: rolCliente.id_rol,
            nombres,
            apellidos,
            correo,
            contrasena: contrasenaCifrada,
            telefono
        });

        res.status(201).json({
            mensaje: 'Usuario registrado correctamente',
            usuario: {
                id_usuario: nuevoUsuario.id_usuario,
                nombres: nuevoUsuario.nombres,
                apellidos: nuevoUsuario.apellidos,
                correo: nuevoUsuario.correo,
                telefono: nuevoUsuario.telefono
            }
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar el usuario',
            error: error.message
        });
    }
});

// Crear usuario administrador
router.post('/admin', async (req, res) => {
    try {
        const {
            nombres,
            apellidos,
            correo,
            contrasena,
            telefono
        } = req.body;

        if (!nombres || !apellidos || !correo || !contrasena) {
            return res.status(400).json({
                mensaje: 'Complete todos los campos obligatorios'
            });
        }

        const usuarioExistente = await Usuario.findOne({
            where: { correo }
        });

        if (usuarioExistente) {
            return res.status(400).json({
                mensaje: 'Este correo ya está registrado'
            });
        }

        const rolAdmin = await Rol.findOne({
            where: { nombre_rol: 'Administrador' }
        });

        if (!rolAdmin) {
            return res.status(400).json({
                mensaje: 'No se encontró el rol Administrador'
            });
        }

        const contrasenaCifrada = await bcrypt.hash(contrasena, 10);

        const nuevoAdmin = await Usuario.create({
            id_rol: rolAdmin.id_rol,
            nombres,
            apellidos,
            correo,
            contrasena: contrasenaCifrada,
            telefono,
            estado: 'Activo'
        });

        res.status(201).json({
            mensaje: 'Administrador creado correctamente',
            usuario: {
                id_usuario: nuevoAdmin.id_usuario,
                nombres: nuevoAdmin.nombres,
                apellidos: nuevoAdmin.apellidos,
                correo: nuevoAdmin.correo,
                rol: 'Administrador'
            }
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al crear administrador',
            error: error.message
        });
    }
});

// Iniciar sesión
router.post('/login', async (req, res) => {
    try {
        const { correo, contrasena } = req.body;

        if (!correo || !contrasena) {
            return res.status(400).json({
                mensaje: 'Ingrese el correo y la contraseña'
            });
        }

        const usuario = await Usuario.findOne({
            where: { correo },
            include: [{
                model: Rol,
                attributes: ['nombre_rol']
            }]
        });

        if (!usuario) {
            return res.status(404).json({
                mensaje: 'El usuario no existe'
            });
        }

        if (usuario.estado !== 'Activo') {
            return res.status(403).json({
                mensaje: 'El usuario se encuentra inactivo'
            });
        }

        const contrasenaCorrecta = await bcrypt.compare(
            contrasena,
            usuario.contrasena
        );

        if (!contrasenaCorrecta) {
            return res.status(401).json({
                mensaje: 'Contraseña incorrecta'
            });
        }

        res.json({
            mensaje: 'Inicio de sesión exitoso',
            usuario: {
                id_usuario: usuario.id_usuario,
                nombres: usuario.nombres,
                apellidos: usuario.apellidos,
                correo: usuario.correo,
                telefono: usuario.telefono,
                rol: usuario.Rol.nombre_rol
            }
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al iniciar sesión',
            error: error.message
        });
    }
});

// Editar usuario
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombres, apellidos, correo, contrasena, telefono, estado } = req.body;

        const usuario = await Usuario.findByPk(id);

        if (!usuario) {
            return res.status(404).json({
                mensaje: 'Usuario no encontrado'
            });
        }

        if (correo) {
            const correoExistente = await Usuario.findOne({
                where: { correo }
            });

            if (correoExistente && correoExistente.id_usuario != id) {
                return res.status(400).json({
                    mensaje: 'Este correo ya está registrado por otro usuario'
                });
            }
        }

        let datosActualizar = {
            nombres,
            apellidos,
            correo,
            telefono,
            estado
        };

        if (contrasena) {
            datosActualizar.contrasena = await bcrypt.hash(contrasena, 10);
        }

        Object.keys(datosActualizar).forEach(campo => {
            if (datosActualizar[campo] === undefined) {
                delete datosActualizar[campo];
            }
        });

        await usuario.update(datosActualizar);

        res.json({
            mensaje: 'Usuario actualizado correctamente',
            usuario: {
                id_usuario: usuario.id_usuario,
                nombres: usuario.nombres,
                apellidos: usuario.apellidos,
                correo: usuario.correo,
                telefono: usuario.telefono,
                estado: usuario.estado
            }
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al actualizar el usuario',
            error: error.message
        });
    }
});

module.exports = router;