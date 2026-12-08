const { DataTypes } = require('sequelize');
const sequelize = require('../db/connection');

const Cuota = sequelize.define('Cuota', {
  id: { type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
},
  reserva_id: { type: DataTypes.INTEGER,
    allowNull: false
},
  numero_cuota: { type: DataTypes.INTEGER,
    allowNull: false
  },
  monto: { type: DataTypes.DECIMAL(10,2),
    allowNull: false
},
  fecha_vencimiento: { type: DataTypes.DATE,
    allowNull: false
},
  estado: { type: DataTypes.ENUM('pendiente', 'pagada', 'vencida'),
    defaultValue: 'pendiente'
}
}, { tableName: 'cuotas',
    timestamps: true
});

module.exports = Cuota;