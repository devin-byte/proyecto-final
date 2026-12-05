
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    'PROPROP',
    'root',
    '12345678', // pongan su contraceña de MySQL para que funcione
    {
        host: 'localhost',
        dialect: 'mysql'
    }
);

const conectarDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Conexion a MySQL exitosa');
    } catch (error) {
        console.log('Error al conectar con MySQL:', error);
    }
};

module.exports = { sequelize, conectarDB };
