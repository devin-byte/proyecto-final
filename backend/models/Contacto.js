const { DataTypes } = require('sequelize');
const sequelize = require('../db/connection');

const Contacto = sequelize.define('Contacto', {
  id: { type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
},
  nombre: { type: DataTypes.STRING,
    allowNull: false
},
  email: { type: DataTypes.STRING,
    allowNull: false
},
  telefono: { type: DataTypes.STRING
  },
  mensaje: { type: DataTypes.TEXT,
    allowNull: false
},
  propiedad_id: { type: DataTypes.INTEGER
  }
}, { tableName: 'contactos',
    timestamps: true
});

module.exports = Contacto;