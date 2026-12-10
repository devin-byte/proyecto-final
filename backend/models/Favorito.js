const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/connection');

const Favorito = sequelize.define('Favorito', {
  id_favorito: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_usuario: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  id_propiedad: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  fecha_registro: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'favoritos',
  timestamps: false
});

module.exports = Favorito;