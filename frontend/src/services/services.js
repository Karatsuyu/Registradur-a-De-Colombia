import api from './api';

// Servicios de Personas
export const personaService = {
  getAll: () => api.get('/personas'),
  getById: (id) => api.get(`/personas/${id}`),
  create: (data) => api.post('/personas', data),
  update: (id, data) => api.put(`/personas/${id}`, data),
  delete: (id) => api.delete(`/personas/${id}`),
  search: (query) => api.get(`/personas/search?q=${query}`),
};

// Servicios de Documentos
export const documentoService = {
  getByPersonaId: (personaId) => api.get(`/documentos/persona/${personaId}`),
  create: (data) => api.post('/documentos', data),
  checkExists: (numeroDocumento) => api.get(`/documentos/check/${numeroDocumento}`),
  updateEstado: (id, estadoId) => api.patch(`/documentos/${id}/estado`, { estado_id: estadoId }),
  delete: (id) => api.delete(`/documentos/${id}`),
};

// Servicios de Catálogos
export const catalogoService = {
  getPaises: () => api.get('/catalogos/paises'),
  getDepartamentosByPais: (paisId) => api.get(`/catalogos/departamentos/pais/${paisId}`),
  getCiudadesByDepartamento: (departamentoId) => api.get(`/catalogos/ciudades/departamento/${departamentoId}`),
  getTiposDocumento: () => api.get('/catalogos/tipos-documento'),
  getEstadosDocumento: () => api.get('/catalogos/estados-documento'),
  getAllLocations: () => api.get('/catalogos/locations/all'),
};

// Servicios de Reportes
export const reporteService = {
  getReporteUsuarios: (filtros = {}) => {
    const params = new URLSearchParams(filtros);
    return api.get(`/reportes/usuarios?${params}`);
  },
  getReporteDepartamental: (filtros = {}) => {
    const params = new URLSearchParams(filtros);
    return api.get(`/reportes/departamental?${params}`);
  },
  getEstadisticas: () => api.get('/reportes/estadisticas'),
};
