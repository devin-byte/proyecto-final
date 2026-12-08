const { DataTypes } = require('sequelize');
const {sequelize} = require('../db/connection');

const ImagenPropiedad = sequelize.define('ImagenPropiedad', {
  id_imagen: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_propiedad: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  url: {
    type: DataTypes.STRING,
    allowNull: false
  },
  es_principal: {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  },
  fecha_subida: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'imagenes_propiedades',
  timestamps: false
});

module.exports = ImagenPropiedad;