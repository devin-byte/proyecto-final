const sequelize = require('./db/connection');
sequelize.authenticate()
.then(() => console.log('Conectado a Mysql 👽'))
.catch(err => console.error('Error 🥺', err));