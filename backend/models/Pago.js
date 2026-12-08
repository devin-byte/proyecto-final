const { DataTypes } = require('sequelize');
const {sequelize} = require('../db/connection');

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
  monto: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  fecha_pago: {
    type: DataTypes.DATE,
    allowNull: false
  },
  metodo_pago: {
    type: DataTypes.STRING
  },
  comprobante: {
    type: DataTypes.STRING
  }
}, {
  tableName: 'pagos',
  timestamps: false
});

module.exports = Pago;