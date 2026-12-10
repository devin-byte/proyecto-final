const { DataTypes } = require('sequelize');
const {sequelize} = require('../db/connection');

const DocumentoFinanciero = sequelize.define('DocumentoFinanciero', {
  id_documento: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_usuario: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  ruta_archivo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  tipo: {
    type: DataTypes.STRING
  },
  fecha_subida: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'documentos_financieros',
  timestamps: false
});

module.exports = DocumentoFinanciero;