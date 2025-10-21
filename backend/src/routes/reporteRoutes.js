const express = require('express');
const router = express.Router();
const ReporteController = require('../controllers/reporteController');

// Rutas de reportes
router.get('/usuarios', ReporteController.getReporteUsuarios);
router.get('/departamental', ReporteController.getReporteDepartamental);
router.get('/estadisticas', ReporteController.getEstadisticas);

module.exports = router;
