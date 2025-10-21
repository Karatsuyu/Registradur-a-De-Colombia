const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const { testConnection } = require('./config/database');
const personaRoutes = require('./routes/personaRoutes');
const documentoRoutes = require('./routes/documentoRoutes');
const catalogoRoutes = require('./routes/catalogoRoutes');
const reporteRoutes = require('./routes/reporteRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rutas
app.get('/', (req, res) => {
  res.json({
    message: 'API Registraduría Nacional de Colombia',
    version: '1.0.0',
    endpoints: {
      personas: '/api/personas',
      documentos: '/api/documentos',
      catalogos: '/api/catalogos',
      reportes: '/api/reportes'
    }
  });
});

app.use('/api/personas', personaRoutes);
app.use('/api/documentos', documentoRoutes);
app.use('/api/catalogos', catalogoRoutes);
app.use('/api/reportes', reporteRoutes);

// Manejador de errores 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Manejador de errores global
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// Iniciar servidor
const startServer = async () => {
  try {
    // Verificar conexión a la base de datos
    const dbConnected = await testConnection();
    
    if (!dbConnected) {
      console.error('❌ No se pudo conectar a la base de datos. Verifica la configuración.');
      process.exit(1);
    }

    app.listen(PORT, () => {
      console.log(`\n🚀 Servidor corriendo en http://localhost:${PORT}`);
      console.log(`📊 Ambiente: ${process.env.NODE_ENV || 'development'}`);
      console.log(`\n📌 Endpoints disponibles:`);
      console.log(`   - GET  /api/personas`);
      console.log(`   - POST /api/personas`);
      console.log(`   - GET  /api/documentos/persona/:id`);
      console.log(`   - POST /api/documentos`);
      console.log(`   - GET  /api/catalogos/paises`);
      console.log(`   - GET  /api/reportes/usuarios`);
      console.log(`   - GET  /api/reportes/departamental`);
      console.log(`\n✅ Sistema listo para usar\n`);
    });
  } catch (error) {
    console.error('❌ Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
