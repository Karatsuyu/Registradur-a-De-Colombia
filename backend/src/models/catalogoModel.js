const { pool } = require('../config/database');

class CatalogoModel {
  // Obtener todos los países
  static async getPaises() {
    const result = await pool.query('SELECT * FROM paises ORDER BY nombre');
    return result.rows;
  }

  // Obtener departamentos por país
  static async getDepartamentosByPais(paisId) {
    const result = await pool.query(
      'SELECT * FROM departamentos WHERE pais_id = $1 ORDER BY nombre',
      [paisId]
    );
    return result.rows;
  }

  // Obtener ciudades por departamento
  static async getCiudadesByDepartamento(departamentoId) {
    const result = await pool.query(
      'SELECT * FROM ciudades WHERE departamento_id = $1 ORDER BY nombre',
      [departamentoId]
    );
    return result.rows;
  }

  // Obtener todos los tipos de documento
  static async getTiposDocumento() {
    const result = await pool.query('SELECT * FROM tipos_documento ORDER BY nombre');
    return result.rows;
  }

  // Obtener todos los estados de documento
  static async getEstadosDocumento() {
    const result = await pool.query('SELECT * FROM estados_documento ORDER BY nombre');
    return result.rows;
  }

  // Obtener todas las ubicaciones (para inicialización)
  static async getAllLocations() {
    const paises = await this.getPaises();
    const departamentosRes = await pool.query('SELECT * FROM departamentos ORDER BY nombre');
    const ciudadesRes = await pool.query('SELECT * FROM ciudades ORDER BY nombre');
    
    return {
      paises,
      departamentos: departamentosRes.rows,
      ciudades: ciudadesRes.rows
    };
  }
}

module.exports = CatalogoModel;
