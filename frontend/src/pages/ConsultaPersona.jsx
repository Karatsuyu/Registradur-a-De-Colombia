import { useState, useEffect } from 'react';
import { personaService, documentoService } from '../services/services';

function ConsultaPersona() {
  const [searchTerm, setSearchTerm] = useState('');
  const [personas, setPersonas] = useState([]);
  const [selectedPersona, setSelectedPersona] = useState(null);
  const [documentos, setDocumentos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAllPersonas();
  }, []);

  const loadAllPersonas = async () => {
    try {
      setLoading(true);
      const response = await personaService.getAll();
      setPersonas(response.data.data);
    } catch (error) {
      console.error('Error al cargar personas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) {
      loadAllPersonas();
      return;
    }

    try {
      setLoading(true);
      const response = await personaService.search(searchTerm);
      setPersonas(response.data.data);
    } catch (error) {
      console.error('Error en la búsqueda:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPersona = async (persona) => {
    setSelectedPersona(persona);
    try {
      const response = await documentoService.getByPersonaId(persona.id);
      setDocumentos(response.data.data);
    } catch (error) {
      console.error('Error al cargar documentos:', error);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2>Consultar Personas</h2>
        </div>

        <form onSubmit={handleSearch}>
          <div className="form-row">
            <div className="form-group" style={{ flex: 1 }}>
              <label>Buscar por nombre o apellido</label>
              <input
                type="text"
                className="form-control"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Ingrese nombre o apellido..."
              />
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end' }}>
              <button type="submit" className="btn btn-primary">
                🔍 Buscar
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setSearchTerm('');
                  loadAllPersonas();
                }}
              >
                🔄 Limpiar
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Resultados ({personas.length})</h2>
        </div>

        {loading ? (
          <div className="loading">Cargando</div>
        ) : personas.length === 0 ? (
          <p>No se encontraron resultados</p>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Nombre Completo</th>
                  <th>Fecha de Nacimiento</th>
                  <th>Sexo</th>
                  <th>Residencia</th>
                  <th>Teléfono</th>
                  <th>Correo</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {personas.map((persona) => (
                  <tr
                    key={persona.id}
                    style={{
                      backgroundColor: selectedPersona?.id === persona.id ? '#e3f2fd' : 'transparent'
                    }}
                  >
                    <td>{persona.nombre_completo}</td>
                    <td>{new Date(persona.fecha_nacimiento).toLocaleDateString()}</td>
                    <td>{persona.sexo}</td>
                    <td>{persona.ciudad_residencia}, {persona.departamento_residencia}</td>
                    <td>{persona.telefono || 'N/A'}</td>
                    <td>{persona.correo || 'N/A'}</td>
                    <td>
                      <button
                        className="btn btn-primary"
                        style={{ padding: '5px 10px', fontSize: '0.9rem' }}
                        onClick={() => handleSelectPersona(persona)}
                      >
                        Ver Detalles
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedPersona && (
        <div className="card">
          <div className="card-header">
            <h2>Detalles de {selectedPersona.nombre_completo}</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            <div>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '10px' }}>Información Personal</h3>
              <p><strong>Nombres:</strong> {selectedPersona.nombres}</p>
              <p><strong>Apellidos:</strong> {selectedPersona.apellidos}</p>
              <p><strong>Fecha de Nacimiento:</strong> {new Date(selectedPersona.fecha_nacimiento).toLocaleDateString()}</p>
              <p><strong>Sexo:</strong> {selectedPersona.sexo}</p>
              <p><strong>Tipo de Sangre:</strong> {selectedPersona.tipo_sangre || 'N/A'}</p>
              <p><strong>Teléfono:</strong> {selectedPersona.telefono || 'N/A'}</p>
              <p><strong>Correo:</strong> {selectedPersona.correo || 'N/A'}</p>
              <p><strong>Dirección:</strong> {selectedPersona.direccion || 'N/A'}</p>
            </div>

            <div>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '10px' }}>Lugar de Nacimiento</h3>
              <p><strong>País:</strong> {selectedPersona.pais_nacimiento}</p>
              <p><strong>Departamento:</strong> {selectedPersona.departamento_nacimiento}</p>
              <p><strong>Ciudad:</strong> {selectedPersona.ciudad_nacimiento}</p>

              <h3 style={{ color: 'var(--primary-color)', marginTop: '20px', marginBottom: '10px' }}>
                Lugar de Residencia
              </h3>
              <p><strong>País:</strong> {selectedPersona.pais_residencia}</p>
              <p><strong>Departamento:</strong> {selectedPersona.departamento_residencia}</p>
              <p><strong>Ciudad:</strong> {selectedPersona.ciudad_residencia}</p>
            </div>

            <div>
              <h3 style={{ color: 'var(--primary-color)', marginBottom: '10px' }}>Información de los Padres</h3>
              <p><strong>Nombre del Padre:</strong> {selectedPersona.nombre_padre || 'N/A'}</p>
              <p><strong>ID del Padre:</strong> {selectedPersona.identificacion_padre || 'N/A'}</p>
              <p><strong>Nombre de la Madre:</strong> {selectedPersona.nombre_madre || 'N/A'}</p>
              <p><strong>ID de la Madre:</strong> {selectedPersona.identificacion_madre || 'N/A'}</p>
            </div>
          </div>

          <div style={{ marginTop: '20px' }}>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '10px' }}>
              Documentos de Identidad ({documentos.length})
            </h3>
            {documentos.length === 0 ? (
              <p>No hay documentos registrados</p>
            ) : (
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Tipo de Documento</th>
                      <th>Número</th>
                      <th>Estado</th>
                      <th>Fecha de Expedición</th>
                      <th>Fecha de Vencimiento</th>
                    </tr>
                  </thead>
                  <tbody>
                    {documentos.map((doc) => (
                      <tr key={doc.id}>
                        <td>{doc.tipo_documento_nombre}</td>
                        <td>{doc.numero_documento}</td>
                        <td>
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '0.85rem',
                            backgroundColor: doc.estado_nombre === 'Activo' ? '#d4edda' : '#f8d7da',
                            color: doc.estado_nombre === 'Activo' ? '#155724' : '#721c24'
                          }}>
                            {doc.estado_nombre}
                          </span>
                        </td>
                        <td>{doc.fecha_expedicion ? new Date(doc.fecha_expedicion).toLocaleDateString() : 'N/A'}</td>
                        <td>{doc.fecha_vencimiento ? new Date(doc.fecha_vencimiento).toLocaleDateString() : 'N/A'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default ConsultaPersona;
