const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/connection');

const DocumentoFinanciero = sequelize.define('DocumentoFinanciero', {
    id_documento: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    id_pago: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    nombre_documento: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    url_documento: {
        type: DataTypes.STRING(500),
        allowNull: false
    },
    fecha_registro: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'documentos_financieros',
    timestamps: false
});

module.exports = DocumentoFinanciero;