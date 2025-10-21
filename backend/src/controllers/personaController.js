const PersonaModel = require('../models/personaModel');
const { validationResult } = require('express-validator');

class PersonaController {
  // Crear una nueva persona
  static async create(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const personaId = await PersonaModel.create(req.body);
      res.status(201).json({
        success: true,
        message: 'Persona creada exitosamente',
        data: { id: personaId }
      });
    } catch (error) {
      console.error('Error al crear persona:', error);
      res.status(500).json({
        success: false,
        message: 'Error al crear persona',
        error: error.message
      });
    }
  }

  // Obtener todas las personas
  static async getAll(req, res) {
    try {
      const personas = await PersonaModel.getAll();
      res.json({
        success: true,
        data: personas,
        count: personas.length
      });
    } catch (error) {
      console.error('Error al obtener personas:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener personas',
        error: error.message
      });
    }
  }

  // Obtener una persona por ID
  static async getById(req, res) {
    try {
      const { id } = req.params;
      const persona = await PersonaModel.getById(id);
      
      if (!persona) {
        return res.status(404).json({
          success: false,
          message: 'Persona no encontrada'
        });
      }

      res.json({
        success: true,
        data: persona
      });
    } catch (error) {
      console.error('Error al obtener persona:', error);
      res.status(500).json({
        success: false,
        message: 'Error al obtener persona',
        error: error.message
      });
    }
  }

  // Buscar personas
  static async search(req, res) {
    try {
      const { q } = req.query;
      
      if (!q) {
        return res.status(400).json({
          success: false,
          message: 'Parámetro de búsqueda requerido'
        });
      }

      const personas = await PersonaModel.search(q);
      res.json({
        success: true,
        data: personas,
        count: personas.length
      });
    } catch (error) {
      console.error('Error al buscar personas:', error);
      res.status(500).json({
        success: false,
        message: 'Error al buscar personas',
        error: error.message
      });
    }
  }

  // Actualizar una persona
  static async update(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { id } = req.params;
      const updated = await PersonaModel.update(id, req.body);

      if (!updated) {
        return res.status(404).json({
          success: false,
          message: 'Persona no encontrada'
        });
      }

      res.json({
        success: true,
        message: 'Persona actualizada exitosamente'
      });
    } catch (error) {
      console.error('Error al actualizar persona:', error);
      res.status(500).json({
        success: false,
        message: 'Error al actualizar persona',
        error: error.message
      });
    }
  }

  // Eliminar una persona
  static async delete(req, res) {
    try {
      const { id } = req.params;
      const deleted = await PersonaModel.delete(id);

      if (!deleted) {
        return res.status(404).json({
          success: false,
          message: 'Persona no encontrada'
        });
      }

      res.json({
        success: true,
        message: 'Persona eliminada exitosamente'
      });
    } catch (error) {
      console.error('Error al eliminar persona:', error);
      res.status(500).json({
        success: false,
        message: 'Error al eliminar persona',
        error: error.message
      });
    }
  }
}

module.exports = PersonaController;
