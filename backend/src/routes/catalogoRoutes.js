const express = require('express');
const router = express.Router();
const CatalogoController = require('../controllers/catalogoController');

// Rutas de catálogos
router.get('/paises', CatalogoController.getPaises);
router.get('/departamentos/pais/:paisId', CatalogoController.getDepartamentosByPais);
router.get('/ciudades/departamento/:departamentoId', CatalogoController.getCiudadesByDepartamento);
router.get('/tipos-documento', CatalogoController.getTiposDocumento);
router.get('/estados-documento', CatalogoController.getEstadosDocumento);
router.get('/locations/all', CatalogoController.getAllLocations);

module.exports = router;
