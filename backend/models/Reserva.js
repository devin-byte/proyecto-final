const { DataTypes } = require("sequelize");
const { sequelize } = require('../db/connection');

const Reserva = sequelize.define('Reserva',{
    id: { type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    usuario_id: { type: DataTypes.INTEGER,
        allowNull: false
    },
    propiedad_id: { type: DataTypes.INTEGER,
        allowNull: false
    },
    fecha_reserva: { type: DataTypes.DATE,
        allowNull: false
    },
    estado: {
      type: DataTypes.ENUM('pendiente', 'confirmada', 'cancelada'),
      defaultValue: 'pendiente',
    },
  },
  { tableName: "reservas",
    timestamps: true },
);

module.exports = Reserva;
