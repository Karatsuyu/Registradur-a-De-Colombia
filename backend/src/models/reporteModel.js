const { pool } = require('../config/database');

class ReporteModel {
  // Reporte de Usuarios
  // Muestra: país, ciudad de residencia, nombre de la persona, tipo de documento y número
  static async getReporteUsuarios(filtros = {}) {
    let query = 'SELECT * FROM vista_reporte_usuarios WHERE 1=1';
    const params = [];

    if (filtros.pais_residencia) {
      query += ' AND pais_residencia LIKE ?';
      params.push(`%${filtros.pais_residencia}%`);
    }

    if (filtros.ciudad_residencia) {
      query += ' AND ciudad_residencia LIKE ?';
      params.push(`%${filtros.ciudad_residencia}%`);
    }

    if (filtros.tipo_documento) {
      query += ' AND tipo_documento LIKE ?';
      params.push(`%${filtros.tipo_documento}%`);
    }

    if (filtros.estado_documento) {
      query += ' AND estado_documento LIKE ?';
      params.push(`%${filtros.estado_documento}%`);
    }

    query += ' ORDER BY nombre_completo';

    const result = await pool.query(query, params);
    return result.rows;
  }

  // Reporte Departamental
  // Muestra: nombre del departamento, nombre de la persona y sexo
  static async getReporteDepartamental(filtros = {}) {
    let query = 'SELECT * FROM vista_reporte_departamental WHERE 1=1';
    const params = [];

    if (filtros.departamento_residencia) {
      query += ' AND departamento_residencia LIKE ?';
      params.push(`%${filtros.departamento_residencia}%`);
    }

    if (filtros.sexo) {
      query += ' AND sexo = ?';
      params.push(filtros.sexo);
    }

    query += ' ORDER BY departamento_residencia, nombre_completo';

    const result = await pool.query(query, params);
    return result.rows;
  }

  // Estadísticas generales
  static async getEstadisticas() {
    const totalPersonasRes = await pool.query('SELECT COUNT(*) as total FROM personas');
    const totalDocumentosRes = await pool.query('SELECT COUNT(*) as total FROM documentos_personas');
    const porSexoRes = await pool.query(`SELECT sexo, COUNT(*) as cantidad FROM personas GROUP BY sexo`);
    const porDepartamentoRes = await pool.query(
      `SELECT d.nombre as departamento, COUNT(p.id) as cantidad
       FROM personas p
       INNER JOIN departamentos d ON p.departamento_residencia_id = d.id
       GROUP BY d.nombre
       ORDER BY cantidad DESC
       LIMIT 10`
    );
    const porTipoDocumentoRes = await pool.query(
      `SELECT td.nombre as tipo_documento, COUNT(dp.id) as cantidad
       FROM documentos_personas dp
       INNER JOIN tipos_documento td ON dp.tipo_documento_id = td.id
       GROUP BY td.nombre
       ORDER BY cantidad DESC`
    );

    return {
      total_personas: parseInt(totalPersonasRes.rows[0].total, 10),
      total_documentos: parseInt(totalDocumentosRes.rows[0].total, 10),
      distribucion_sexo: porSexoRes.rows,
      top_departamentos: porDepartamentoRes.rows,
      documentos_por_tipo: porTipoDocumentoRes.rows
    };
  }
}

module.exports = ReporteModel;
