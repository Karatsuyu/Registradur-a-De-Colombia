const ReporteModel = require('../models/reporteModel');

class ReporteController {
  // Reporte de Usuarios
  static async getReporteUsuarios(req, res) {
    try {
      const filtros = {
        pais_residencia: req.query.pais_residencia,
        ciudad_residencia: req.query.ciudad_residencia,
        tipo_documento: req.query.tipo_documento,
        estado_documento: req.query.estado_documento
      };

      const reporte = await ReporteModel.getReporteUsuarios(filtros);
      
      res.json({
        success: true,
        data: reporte,
        count: reporte.length,
        filtros: filtros
      });
    } catch (error) {
      console.error('Error al generar reporte de usuarios:', error);
      res.status(500).json({
        success: false,
        message: 'Error al generar reporte de usuarios',
        error: error.message
      });
    }
  }

  // Reporte Departamental
  static async getReporteDepartamental(req, res) {
    try {
      const filtros = {
        departamento_residencia: req.query.departamento_residencia,
        sexo: req.query.sexo
      };

      const reporte = await ReporteModel.getReporteDepartamental(filtros);
      
      res.json({
        success: true,
        data: reporte,
        count: reporte.length,
        filtros: filtros
      });
    } catch (error) {
      console.error('Error al generar reporte departamental:', error);
      res.status(500).json({
        success: false,
        message: 'Error al generar reporte departamental',
        error: error.message
      });
    }
  }

  // Estadísticas generales
  static async getEstadisticas(req, res) {
    try {
      const estadisticas = await ReporteModel.getEstadisticas();
      
      res.json({
        success: true,
        data: estadisticas
      });
    } catch (error) {
      console.error('Error al obtener estadísticas:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener estadísticas',
        error: error.message
      });
    }
  }
}

module.exports = ReporteController;
