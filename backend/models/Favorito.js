const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/connection');

const Favorito = sequelize.define('Favorito', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    usuario_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    propiedad_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    tableName: 'favoritos',
    timestamps: true
});

module.exports = Favorito;