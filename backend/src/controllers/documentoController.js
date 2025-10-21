const DocumentoModel = require('../models/documentoModel');
const { validationResult } = require('express-validator');

class DocumentoController {
  // Crear un nuevo documento
  static async create(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const documentoId = await DocumentoModel.create(req.body);
      res.status(201).json({
        success: true,
        message: 'Documento creado exitosamente',
        data: { id: documentoId }
      });
    } catch (error) {
      console.error('Error al crear documento:', error);
      
      if (error.message.includes('ya existe')) {
        return res.status(409).json({
          success: false,
          message: error.message
        });
      }

      res.status(500).json({
        success: false,
        message: 'Error al crear documento',
        error: error.message
      });
    }
  }

  // Obtener documentos de una persona
  static async getByPersonaId(req, res) {
    try {
      const { personaId } = req.params;
      const documentos = await DocumentoModel.getByPersonaId(personaId);
      
      res.json({
        success: true,
        data: documentos,
        count: documentos.length
      });
    } catch (error) {
      console.error('Error al obtener documentos:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener documentos',
        error: error.message
      });
    }
  }

  // Verificar si un documento existe
  static async checkExists(req, res) {
    try {
      const { numeroDocumento } = req.params;
      const documento = await DocumentoModel.checkDocumentoExists(numeroDocumento);
      
      res.json({
        success: true,
        exists: documento !== null,
        data: documento
      });
    } catch (error) {
      console.error('Error al verificar documento:', error);
      res.status(500).json({
        success: false,
        message: 'Error al verificar documento',
        error: error.message
      });
    }
  }

  // Actualizar estado de un documento
  static async updateEstado(req, res) {
    try {
      const { id } = req.params;
      const { estado_id } = req.body;

      if (!estado_id) {
        return res.status(400).json({
          success: false,
          message: 'El estado_id es requerido'
        });
      }

      const updated = await DocumentoModel.updateEstado(id, estado_id);

      if (!updated) {
        return res.status(404).json({
          success: false,
          message: 'Documento no encontrado'
        });
      }

      res.json({
        success: true,
        message: 'Estado del documento actualizado exitosamente'
      });
    } catch (error) {
      console.error('Error al actualizar estado:', error);
      res.status(500).json({
        success: false,
        message: 'Error al actualizar estado del documento',
        error: error.message
      });
    }
  }

  // Eliminar un documento
  static async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await DocumentoModel.delete(id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Documento no encontrado'
        });
      }

      res.json({
        success: true,
        message: 'Documento eliminado exitosamente'
      });
    } catch (error) {
      console.error('Error al eliminar documento:', error);
      res.status(500).json({
        success: false,
        message: 'Error al eliminar documento',
        error: error.message
      });
    }
  }
}

module.exports = DocumentoController;
