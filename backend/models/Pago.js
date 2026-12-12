const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/connection');

const Pago = sequelize.define('Pago', {
    id_pago: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    id_cuota: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    monto_pagado: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false
    },
    metodo_pago: {
        type: DataTypes.STRING(50),
        allowNull: true
    },
    fecha_pago: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    referencia: {
        type: DataTypes.STRING(150),
        allowNull: true
    }
}, {
    tableName: 'pagos',
    timestamps: false
});

module.exports = Pago;