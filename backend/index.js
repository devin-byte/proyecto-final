
const express = require('express');
const cors = require('cors');
const { sequelize, conectarDB } = require('./db/connection');

const favoritosRoutes = require('./routes/favoritos');
const reservasRoutes = require('./routes/reservas');
const contactosRoutes = require('./routes/contactos');
const cuotasRoutes = require('./routes/cuotas');
const documentosFinancierosRoutes = require('./routes/documentosFinancieros');
const imagenesPropiedadRoutes = require('./routes/imagenesPropiedad');
const pagosRoutes = require('./routes/pagos');
const usuariosRoutes = require('./routes/usuarios');
const propiedadesRoutes = require('./routes/propiedades');
const tiposPropiedadRoutes = require('./routes/tiposPropiedad');

// Cargar modelos
require('./models/Favorito');
require('./models/Reserva');
require('./models/Contacto');
require('./models/Cuota');
require('./models/Pago');
require('./models/DocumentoFinanciero');
require('./models/ImagenPropiedad');

const Rol = require('./models/Rol');
const Usuario = require('./models/Usuario');

const TipoPropiedad = require('./models/TipoPropiedad');
const Propiedad = require('./models/Propiedad');

// Relaciones entre Usuario y Rol
Rol.hasMany(Usuario, {
    foreignKey: 'id_rol'
});

Usuario.belongsTo(Rol, {
    foreignKey: 'id_rol'
});

// Relaciones entre TipoPropiedad y Propiedad
TipoPropiedad.hasMany(Propiedad, {
    foreignKey: 'id_tipo'
});

Propiedad.belongsTo(TipoPropiedad, {
    foreignKey: 'id_tipo'
});

const app = express();

app.use(cors());
app.use(express.json());

// Rutas de la API
app.use('/api/favoritos', favoritosRoutes);
app.use('/api/reservas', reservasRoutes);
app.use('/api/contactos', contactosRoutes);
app.use('/api/cuotas', cuotasRoutes);
app.use('/api/documentos-financieros', documentosFinancierosRoutes);
app.use('/api/imagenes-propiedad', imagenesPropiedadRoutes);
app.use('/api/pagos', pagosRoutes);
app.use('/api/usuarios', usuariosRoutes);
app.use('/api/propiedades', propiedadesRoutes);
app.use('/api/tipos-propiedad', tiposPropiedadRoutes);

app.get('/', (req, res) => {
    res.send('Backend funcionando correctamente');
});

const PORT = process.env.PORT || 3001;

conectarDB().then(() => {
    sequelize.sync()
        .then(() => console.log('Tablas sincronizadas'))
        .catch((err) => console.error('Error al sincronizar: ', err));

    app.listen(PORT, () => {
        console.log(`Backend corriendo en puerto ${PORT}`);
    });
});
