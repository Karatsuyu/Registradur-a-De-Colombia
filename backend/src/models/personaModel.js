const { pool } = require('../config/database');

class PersonaModel {
  // Crear una nueva persona
  static async create(personaData) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const result = await client.query(
        `INSERT INTO personas (
          nombres, apellidos, telefono, direccion, correo, tipo_sangre,
          fecha_nacimiento, sexo, pais_nacimiento_id, departamento_nacimiento_id,
          ciudad_nacimiento_id, pais_residencia_id, departamento_residencia_id,
          ciudad_residencia_id, nombre_padre, identificacion_padre,
          nombre_madre, identificacion_madre
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18) RETURNING id`,
        [
          personaData.nombres,
          personaData.apellidos,
          personaData.telefono,
          personaData.direccion,
          personaData.correo,
          personaData.tipo_sangre,
          personaData.fecha_nacimiento,
          personaData.sexo,
          personaData.pais_nacimiento_id,
          personaData.departamento_nacimiento_id,
          personaData.ciudad_nacimiento_id,
          personaData.pais_residencia_id,
          personaData.departamento_residencia_id,
          personaData.ciudad_residencia_id,
          personaData.nombre_padre,
          personaData.identificacion_padre,
          personaData.nombre_madre,
          personaData.identificacion_madre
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

  // Obtener todas las personas con información completa
  static async getAll() {
    const result = await pool.query('SELECT * FROM vista_personas_completa');
    return result.rows;
  }

  // Obtener persona por ID
  static async getById(id) {
    const result = await pool.query('SELECT * FROM vista_personas_completa WHERE id = $1', [id]);
    return result.rows[0];
  }

  // Buscar personas por nombre o apellido (case-insensitive)
  static async search(searchTerm) {
    const likeTerm = `%${searchTerm}%`;
    const result = await pool.query(
      `SELECT * FROM vista_personas_completa 
       WHERE nombres ILIKE $1 OR apellidos ILIKE $2`,
      [likeTerm, likeTerm]
    );
    return result.rows;
  }

  // Actualizar una persona
  static async update(id, personaData) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      const result = await client.query(
        `UPDATE personas SET
          nombres = $1, apellidos = $2, telefono = $3, direccion = $4,
          correo = $5, tipo_sangre = $6, fecha_nacimiento = $7, sexo = $8,
          pais_nacimiento_id = $9, departamento_nacimiento_id = $10,
          ciudad_nacimiento_id = $11, pais_residencia_id = $12,
          departamento_residencia_id = $13, ciudad_residencia_id = $14,
          nombre_padre = $15, identificacion_padre = $16,
          nombre_madre = $17, identificacion_madre = $18
        WHERE id = $19`,
        [
          personaData.nombres,
          personaData.apellidos,
          personaData.telefono,
          personaData.direccion,
          personaData.correo,
          personaData.tipo_sangre,
          personaData.fecha_nacimiento,
          personaData.sexo,
          personaData.pais_nacimiento_id,
          personaData.departamento_nacimiento_id,
          personaData.ciudad_nacimiento_id,
          personaData.pais_residencia_id,
          personaData.departamento_residencia_id,
          personaData.ciudad_residencia_id,
          personaData.nombre_padre,
          personaData.identificacion_padre,
          personaData.nombre_madre,
          personaData.identificacion_madre,
          id
        ]
      );

      await client.query('COMMIT');
      return result.rowCount > 0;
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  // Eliminar una persona
  static async delete(id) {
    const result = await pool.query('DELETE FROM personas WHERE id = $1', [id]);
    return result.rowCount > 0;
  }
}

module.exports = PersonaModel;
