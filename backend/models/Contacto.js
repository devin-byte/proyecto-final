const { DataTypes } = require('sequelize');
const {sequelize} = require('../db/connection');

const Contacto = sequelize.define('Contacto', {
  id_contacto: {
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
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false
  },
  telefono: {
    type: DataTypes.STRING
  },
  mensaje: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  fecha_contacto: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'contactos',
  timestamps: false
});

module.exports = Contacto;