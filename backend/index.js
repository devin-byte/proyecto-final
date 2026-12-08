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

require('./models/Favorito');
require('./models/Reserva');
require('./models/Contacto');
require('./models/Cuota');
require('./models/Pago');
require('./models/DocumentoFinanciero');
require('./models/ImagenPropiedad');
require('./models/Rol');
require('./models/Usuario');
require('./models/TipoPropiedad');
require('./models/Propiedad');

const app = express();

app.use(cors());
app.use(express.json());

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