import { useState, useEffect } from 'react';
import { personaService, documentoService, catalogoService } from '../services/services';

function RegistroPersona() {
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    telefono: '',
    direccion: '',
    correo: '',
    tipo_sangre: '',
    fecha_nacimiento: '',
    sexo: 'Masculino',
    pais_nacimiento_id: '',
    departamento_nacimiento_id: '',
    ciudad_nacimiento_id: '',
    pais_residencia_id: '',
    departamento_residencia_id: '',
    ciudad_residencia_id: '',
    nombre_padre: '',
    identificacion_padre: '',
    nombre_madre: '',
    identificacion_madre: ''
  });

  const [documentos, setDocumentos] = useState([{
    tipo_documento_id: '',
    numero_documento: '',
    estado_id: '',
    fecha_expedicion: '',
    fecha_vencimiento: '',
    observaciones: ''
  }]);

  const [catalogos, setCatalogos] = useState({
    paises: [],
    departamentosNacimiento: [],
    ciudadesNacimiento: [],
    departamentosResidencia: [],
    ciudadesResidencia: [],
    tiposDocumento: [],
    estadosDocumento: []
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    loadCatalogos();
  }, []);

  const loadCatalogos = async () => {
    try {
      const [paises, tiposDoc, estadosDoc] = await Promise.all([
        catalogoService.getPaises(),
        catalogoService.getTiposDocumento(),
        catalogoService.getEstadosDocumento()
      ]);

      setCatalogos(prev => ({
        ...prev,
        paises: paises.data.data,
        tiposDocumento: tiposDoc.data.data,
        estadosDocumento: estadosDoc.data.data
      }));
    } catch (error) {
      console.error('Error al cargar catálogos:', error);
      setMessage({ type: 'error', text: 'Error al cargar catálogos' });
    }
  };

  const loadDepartamentos = async (paisId, tipo) => {
    try {
      const response = await catalogoService.getDepartamentosByPais(paisId);
      if (tipo === 'nacimiento') {
        setCatalogos(prev => ({ ...prev, departamentosNacimiento: response.data.data, ciudadesNacimiento: [] }));
        setFormData(prev => ({ ...prev, departamento_nacimiento_id: '', ciudad_nacimiento_id: '' }));
      } else {
        setCatalogos(prev => ({ ...prev, departamentosResidencia: response.data.data, ciudadesResidencia: [] }));
        setFormData(prev => ({ ...prev, departamento_residencia_id: '', ciudad_residencia_id: '' }));
      }
    } catch (error) {
      console.error('Error al cargar departamentos:', error);
    }
  };

  const loadCiudades = async (departamentoId, tipo) => {
    try {
      const response = await catalogoService.getCiudadesByDepartamento(departamentoId);
      if (tipo === 'nacimiento') {
        setCatalogos(prev => ({ ...prev, ciudadesNacimiento: response.data.data }));
        setFormData(prev => ({ ...prev, ciudad_nacimiento_id: '' }));
      } else {
        setCatalogos(prev => ({ ...prev, ciudadesResidencia: response.data.data }));
        setFormData(prev => ({ ...prev, ciudad_residencia_id: '' }));
      }
    } catch (error) {
      console.error('Error al cargar ciudades:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'pais_nacimiento_id' && value) {
      loadDepartamentos(value, 'nacimiento');
    }
    if (name === 'departamento_nacimiento_id' && value) {
      loadCiudades(value, 'nacimiento');
    }
    if (name === 'pais_residencia_id' && value) {
      loadDepartamentos(value, 'residencia');
    }
    if (name === 'departamento_residencia_id' && value) {
      loadCiudades(value, 'residencia');
    }
  };

  const handleDocumentoChange = (index, field, value) => {
    const newDocumentos = [...documentos];
    newDocumentos[index][field] = value;
    setDocumentos(newDocumentos);
  };

  const addDocumento = () => {
    setDocumentos([...documentos, {
      tipo_documento_id: '',
      numero_documento: '',
      estado_id: '',
      fecha_expedicion: '',
      fecha_vencimiento: '',
      observaciones: ''
    }]);
  };

  const removeDocumento = (index) => {
    if (documentos.length > 1) {
      setDocumentos(documentos.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      // Crear la persona
      const personaResponse = await personaService.create(formData);
      const personaId = personaResponse.data.data.id;

      // Crear los documentos
      for (const doc of documentos) {
        if (doc.numero_documento && doc.tipo_documento_id) {
          await documentoService.create({
            ...doc,
            persona_id: personaId
          });
        }
      }

      setMessage({ type: 'success', text: 'Persona registrada exitosamente' });
      
      // Limpiar formulario
      setTimeout(() => {
        window.location.reload();
      }, 2000);

    } catch (error) {
      console.error('Error al registrar:', error);
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Error al registrar la persona' 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2>Registrar Nueva Persona</h2>
        </div>

        {message && (
          <div className={`alert alert-${message.type}`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Datos Personales */}
          <h3 style={{ marginTop: '20px', marginBottom: '15px', color: 'var(--primary-color)' }}>
            Datos Personales
          </h3>
          <div className="form-row">
            <div className="form-group">
              <label>Nombres *</label>
              <input
                type="text"
                name="nombres"
                className="form-control"
                value={formData.nombres}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Apellidos *</label>
              <input
                type="text"
                name="apellidos"
                className="form-control"
                value={formData.apellidos}
                onChange={handleInputChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Fecha de Nacimiento *</label>
              <input
                type="date"
                name="fecha_nacimiento"
                className="form-control"
                value={formData.fecha_nacimiento}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Sexo *</label>
              <select
                name="sexo"
                className="form-control"
                value={formData.sexo}
                onChange={handleInputChange}
                required
              >
                <option value="Masculino">Masculino</option>
                <option value="Femenino">Femenino</option>
              </select>
            </div>
            <div className="form-group">
              <label>Tipo de Sangre</label>
              <select
                name="tipo_sangre"
                className="form-control"
                value={formData.tipo_sangre}
                onChange={handleInputChange}
              >
                <option value="">Seleccionar...</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Teléfono</label>
              <input
                type="tel"
                name="telefono"
                className="form-control"
                value={formData.telefono}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>Correo Electrónico</label>
              <input
                type="email"
                name="correo"
                className="form-control"
                value={formData.correo}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Dirección</label>
            <input
              type="text"
              name="direccion"
              className="form-control"
              value={formData.direccion}
              onChange={handleInputChange}
            />
          </div>

          {/* Lugar de Nacimiento */}
          <h3 style={{ marginTop: '30px', marginBottom: '15px', color: 'var(--primary-color)' }}>
            Lugar de Nacimiento
          </h3>
          <div className="form-row">
            <div className="form-group">
              <label>País *</label>
              <select
                name="pais_nacimiento_id"
                className="form-control"
                value={formData.pais_nacimiento_id}
                onChange={handleInputChange}
                required
              >
                <option value="">Seleccionar...</option>
                {catalogos.paises.map(pais => (
                  <option key={pais.id} value={pais.id}>{pais.nombre}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Departamento *</label>
              <select
                name="departamento_nacimiento_id"
                className="form-control"
                value={formData.departamento_nacimiento_id}
                onChange={handleInputChange}
                required
                disabled={!formData.pais_nacimiento_id}
              >
                <option value="">Seleccionar...</option>
                {catalogos.departamentosNacimiento.map(dept => (
                  <option key={dept.id} value={dept.id}>{dept.nombre}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Ciudad *</label>
              <select
                name="ciudad_nacimiento_id"
                className="form-control"
                value={formData.ciudad_nacimiento_id}
                onChange={handleInputChange}
                required
                disabled={!formData.departamento_nacimiento_id}
              >
                <option value="">Seleccionar...</option>
                {catalogos.ciudadesNacimiento.map(ciudad => (
                  <option key={ciudad.id} value={ciudad.id}>{ciudad.nombre}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Lugar de Residencia */}
          <h3 style={{ marginTop: '30px', marginBottom: '15px', color: 'var(--primary-color)' }}>
            Lugar de Residencia
          </h3>
          <div className="form-row">
            <div className="form-group">
              <label>País *</label>
              <select
                name="pais_residencia_id"
                className="form-control"
                value={formData.pais_residencia_id}
                onChange={handleInputChange}
                required
              >
                <option value="">Seleccionar...</option>
                {catalogos.paises.map(pais => (
                  <option key={pais.id} value={pais.id}>{pais.nombre}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Departamento *</label>
              <select
                name="departamento_residencia_id"
                className="form-control"
                value={formData.departamento_residencia_id}
                onChange={handleInputChange}
                required
                disabled={!formData.pais_residencia_id}
              >
                <option value="">Seleccionar...</option>
                {catalogos.departamentosResidencia.map(dept => (
                  <option key={dept.id} value={dept.id}>{dept.nombre}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Ciudad *</label>
              <select
                name="ciudad_residencia_id"
                className="form-control"
                value={formData.ciudad_residencia_id}
                onChange={handleInputChange}
                required
                disabled={!formData.departamento_residencia_id}
              >
                <option value="">Seleccionar...</option>
                {catalogos.ciudadesResidencia.map(ciudad => (
                  <option key={ciudad.id} value={ciudad.id}>{ciudad.nombre}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Información de los Padres */}
          <h3 style={{ marginTop: '30px', marginBottom: '15px', color: 'var(--primary-color)' }}>
            Información de los Padres
          </h3>
          <div className="form-row">
            <div className="form-group">
              <label>Nombre del Padre</label>
              <input
                type="text"
                name="nombre_padre"
                className="form-control"
                value={formData.nombre_padre}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>Identificación del Padre</label>
              <input
                type="text"
                name="identificacion_padre"
                className="form-control"
                value={formData.identificacion_padre}
                onChange={handleInputChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Nombre de la Madre</label>
              <input
                type="text"
                name="nombre_madre"
                className="form-control"
                value={formData.nombre_madre}
                onChange={handleInputChange}
              />
            </div>
            <div className="form-group">
              <label>Identificación de la Madre</label>
              <input
                type="text"
                name="identificacion_madre"
                className="form-control"
                value={formData.identificacion_madre}
                onChange={handleInputChange}
              />
            </div>
          </div>

          {/* Documentos */}
          <h3 style={{ marginTop: '30px', marginBottom: '15px', color: 'var(--primary-color)' }}>
            Documentos de Identidad
          </h3>
          {documentos.map((doc, index) => (
            <div key={index} style={{ border: '1px solid var(--border-color)', padding: '15px', marginBottom: '15px', borderRadius: '4px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h4 style={{ margin: 0, fontSize: '1.1rem' }}>Documento {index + 1}</h4>
                {documentos.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeDocumento(index)}
                    className="btn btn-danger"
                    style={{ padding: '5px 10px', fontSize: '0.9rem' }}
                  >
                    Eliminar
                  </button>
                )}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Tipo de Documento *</label>
                  <select
                    className="form-control"
                    value={doc.tipo_documento_id}
                    onChange={(e) => handleDocumentoChange(index, 'tipo_documento_id', e.target.value)}
                    required
                  >
                    <option value="">Seleccionar...</option>
                    {catalogos.tiposDocumento.map(tipo => (
                      <option key={tipo.id} value={tipo.id}>{tipo.nombre}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Número de Documento *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={doc.numero_documento}
                    onChange={(e) => handleDocumentoChange(index, 'numero_documento', e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Estado *</label>
                  <select
                    className="form-control"
                    value={doc.estado_id}
                    onChange={(e) => handleDocumentoChange(index, 'estado_id', e.target.value)}
                    required
                  >
                    <option value="">Seleccionar...</option>
                    {catalogos.estadosDocumento.map(estado => (
                      <option key={estado.id} value={estado.id}>{estado.nombre}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Fecha de Expedición</label>
                  <input
                    type="date"
                    className="form-control"
                    value={doc.fecha_expedicion}
                    onChange={(e) => handleDocumentoChange(index, 'fecha_expedicion', e.target.value)}
                  />
                </div>
                <div className="form-group">
                  <label>Fecha de Vencimiento</label>
                  <input
                    type="date"
                    className="form-control"
                    value={doc.fecha_vencimiento}
                    onChange={(e) => handleDocumentoChange(index, 'fecha_vencimiento', e.target.value)}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Observaciones</label>
                <textarea
                  className="form-control"
                  value={doc.observaciones}
                  onChange={(e) => handleDocumentoChange(index, 'observaciones', e.target.value)}
                  rows="2"
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addDocumento}
            className="btn btn-secondary"
            style={{ marginBottom: '20px' }}
          >
            ➕ Agregar Otro Documento
          </button>

          <div className="btn-group">
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Guardando...' : '💾 Guardar Registro'}
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => window.location.reload()}
              disabled={loading}
            >
              🔄 Limpiar Formulario
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default RegistroPersona;
