const CatalogoModel = require('../models/catalogoModel');

class CatalogoController {
  // Obtener todos los países
  static async getPaises(req, res) {
    try {
      const paises = await CatalogoModel.getPaises();
      res.json({
        success: true,
        data: paises
      });
    } catch (error) {
      console.error('Error al obtener países:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener países',
        error: error.message
      });
    }
  }

  // Obtener departamentos por país
  static async getDepartamentosByPais(req, res) {
    try {
      const { paisId } = req.params;
      const departamentos = await CatalogoModel.getDepartamentosByPais(paisId);
      res.json({
        success: true,
        data: departamentos
      });
    } catch (error) {
      console.error('Error al obtener departamentos:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener departamentos',
        error: error.message
      });
    }
  }

  // Obtener ciudades por departamento
  static async getCiudadesByDepartamento(req, res) {
    try {
      const { departamentoId } = req.params;
      const ciudades = await CatalogoModel.getCiudadesByDepartamento(departamentoId);
      res.json({
        success: true,
        data: ciudades
      });
    } catch (error) {
      console.error('Error al obtener ciudades:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener ciudades',
        error: error.message
      });
    }
  }

  // Obtener tipos de documento
  static async getTiposDocumento(req, res) {
    try {
      const tipos = await CatalogoModel.getTiposDocumento();
      res.json({
        success: true,
        data: tipos
      });
    } catch (error) {
      console.error('Error al obtener tipos de documento:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener tipos de documento',
        error: error.message
      });
    }
  }

  // Obtener estados de documento
  static async getEstadosDocumento(req, res) {
    try {
      const estados = await CatalogoModel.getEstadosDocumento();
      res.json({
        success: true,
        data: estados
      });
    } catch (error) {
      console.error('Error al obtener estados de documento:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener estados de documento',
        error: error.message
      });
    }
  }

  // Obtener todas las ubicaciones (para inicialización rápida)
  static async getAllLocations(req, res) {
    try {
      const locations = await CatalogoModel.getAllLocations();
      res.json({
        success: true,
        data: locations
      });
    } catch (error) {
      console.error('Error al obtener ubicaciones:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener ubicaciones',
        error: error.message
      });
    }
  }
}

module.exports = CatalogoController;
