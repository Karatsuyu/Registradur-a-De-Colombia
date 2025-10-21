const { pool } = require('../config/database');

class DocumentoModel {
  // Crear un nuevo documento para una persona
  static async create(documentoData) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Verificar si el número de documento ya existe
      const existingRes = await client.query(
        'SELECT id FROM documentos_personas WHERE numero_documento = $1',
        [documentoData.numero_documento]
      );

      if (existingRes.rows.length > 0) {
        throw new Error('El número de documento ya existe en el sistema');
      }

      const result = await client.query(
        `INSERT INTO documentos_personas (
          persona_id, tipo_documento_id, numero_documento, estado_id,
          fecha_expedicion, fecha_vencimiento, observaciones
        ) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
        [
          documentoData.persona_id,
          documentoData.tipo_documento_id,
          documentoData.numero_documento,
          documentoData.estado_id,
          documentoData.fecha_expedicion,
          documentoData.fecha_vencimiento,
          documentoData.observaciones
        ]
      );

      await client.query('COMMIT');
      return result.rows[0].id;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  // Obtener todos los documentos de una persona
  static async getByPersonaId(personaId) {
    const result = await pool.query(
      `SELECT dp.*, td.nombre as tipo_documento_nombre, 
              td.codigo as tipo_documento_codigo,
              ed.nombre as estado_nombre
       FROM documentos_personas dp
       INNER JOIN tipos_documento td ON dp.tipo_documento_id = td.id
       INNER JOIN estados_documento ed ON dp.estado_id = ed.id
       WHERE dp.persona_id = $1`,
      [personaId]
    );
    return result.rows;
  }

  // Verificar si un número de documento existe
  static async checkDocumentoExists(numeroDocumento) {
    const result = await pool.query(
      'SELECT id, persona_id FROM documentos_personas WHERE numero_documento = $1',
      [numeroDocumento]
    );
    return result.rows.length > 0 ? result.rows[0] : null;
  }

  // Actualizar estado de un documento
  static async updateEstado(documentoId, estadoId) {
    const result = await pool.query(
      'UPDATE documentos_personas SET estado_id = $1 WHERE id = $2',
      [estadoId, documentoId]
    );
    return result.rowCount > 0;
  }

  // Eliminar un documento
  static async delete(id) {
    const result = await pool.query(
      'DELETE FROM documentos_personas WHERE id = $1',
      [id]
    );
    return result.rowCount > 0;
  }
}

module.exports = DocumentoModel;
