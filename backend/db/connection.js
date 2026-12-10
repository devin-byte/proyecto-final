const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'mysql',
        dialectOptions: {
            ssl: false,
            allowPublicKeyRetrieval: true
        },
        logging: false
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