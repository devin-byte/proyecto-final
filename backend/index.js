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
const favoritosRoutes = require('./routes/favoritos');
const reservasRoutes = require('./routes/reservas');

const app = express();

app.use(cors());
app.use(express.json());

// RELACIONES
Rol.hasMany(Usuario, { foreignKey: 'id_rol' });
Usuario.belongsTo(Rol, { foreignKey: 'id_rol' });

TipoPropiedad.hasMany(Propiedad, { foreignKey: 'id_tipo' });
Propiedad.belongsTo(TipoPropiedad, { foreignKey: 'id_tipo' });

Usuario.hasMany(Propiedad, { foreignKey: 'id_usuario' });
Propiedad.belongsTo(Usuario, { foreignKey: 'id_usuario' });

// RUTAS
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/propiedades', propiedadesRoutes);
app.use('/api/tipos-propiedad', tiposPropiedadRoutes);
app.use('/api/favoritos', favoritosRoutes);
app.use('/api/reservas', reservasRoutes);

app.get('/', (req, res) => {
    res.send('Backend de PROPROP funcionando');
});

const PORT = 3001;

conectarDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Backend corriendo en el puerto ${PORT}`);
    });
});