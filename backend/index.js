const express = require('express');
const cors = require('cors');

const { conectarDB } = require('./db/connection');

const Rol = require('./models/Rol');
const Usuario = require('./models/Usuario');
const TipoPropiedad = require('./models/TipoPropiedad');
const Propiedad = require('./models/Propiedad');

const usuariosRoutes = require('./routes/usuarios');
const propiedadesRoutes = require('./routes/propiedades');
const tiposPropiedadRoutes = require('./routes/tiposPropiedad');

const app = express();

app.use(cors());
app.use(express.json());

// RUTAS
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/propiedades', propiedadesRoutes);
app.use('/api/tipos-propiedad', tiposPropiedadRoutes);

// RELACIONES DE LOS MODELOS

Rol.hasMany(Usuario, { foreignKey: 'id_rol' });
Usuario.belongsTo(Rol, { foreignKey: 'id_rol' });

TipoPropiedad.hasMany(Propiedad, { foreignKey: 'id_tipo' });
Propiedad.belongsTo(TipoPropiedad, { foreignKey: 'id_tipo' });

Usuario.hasMany(Propiedad, { foreignKey: 'id_usuario' });
Propiedad.belongsTo(Usuario, { foreignKey: 'id_usuario' });

// RUTA PRINCIPAL

app.get('/', (req, res) => {
    res.send('Backend funcionando');
});

// INICIAR SERVIDOR

const iniciarServidor = async () => {
    await conectarDB();

    console.log('Modelos cargados correctamente:');
    console.log('Rol');
    console.log('Usuario');
    console.log('TipoPropiedad');
    console.log('Propiedad');

    app.listen(3001, () => {
        console.log('Backend corriendo en el puerto 3001');
    });
};

iniciarServidor();