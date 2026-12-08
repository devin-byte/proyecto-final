const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/connection');

const Propiedad = sequelize.define('Propiedad', {
    id_propiedad: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    id_tipo: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    id_usuario: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    titulo: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT
    },
    precio: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false
    },
    ubicacion: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    direccion: {
        type: DataTypes.STRING(255)
    },
    habitaciones: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    banos: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    area: {
        type: DataTypes.DECIMAL(10, 2)
    },
    imagen_url: {
        type: DataTypes.STRING(500)
    },
    estado: {
        type: DataTypes.ENUM(
            'Disponible',
            'En Proceso',
            'Vendido',
            'Alquilado'
        ),
        defaultValue: 'Disponible'
    },
    fecha_registro: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'propiedades',
    timestamps: false
});

module.exports = Propiedad;