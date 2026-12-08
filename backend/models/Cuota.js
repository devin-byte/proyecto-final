const { DataTypes } = require('sequelize');
const {sequelize} = require('../db/connection');

const Cuota = sequelize.define('Cuota', {
  id_cuota: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  id_reserva: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  numero_cuota: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  monto: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  fecha_vencimiento: {
    type: DataTypes.DATE,
    allowNull: false
  },
  estado: {
    type: DataTypes.ENUM('Pendiente', 'Pagada', 'Vencida'),
    defaultValue: 'Pendiente'
  }
}, {
  tableName: 'cuotas',
  timestamps: false
});

module.exports = Cuota;