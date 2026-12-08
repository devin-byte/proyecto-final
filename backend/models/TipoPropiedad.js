const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/connection');

const TipoPropiedad = sequelize.define('TipoPropiedad', {
    id_tipo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre_tipo: {
        type: DataTypes.STRING(50),
        allowNull: false,
        unique: true
    }
}, {
    tableName: 'tipos_propiedad',
    timestamps: false
});

module.exports = TipoPropiedad;