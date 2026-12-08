const { DataTypes } = require("sequelize");
const { sequelize } = require('../db/connection');

const Reserva = sequelize.define('Reserva', {
  id_reserva: {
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
  fecha_reserva: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  estado: {
    type: DataTypes.ENUM('Pendiente', 'Aprobada', 'Rechazada', 'Cancelada', 'Completada'),
    defaultValue: 'Pendiente'
  },
  observaciones: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'reservas',
  timestamps: false
});

module.exports = Reserva;