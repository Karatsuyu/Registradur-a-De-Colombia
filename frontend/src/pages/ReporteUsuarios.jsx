import { useState, useEffect } from 'react';
import { reporteService } from '../services/services';

function ReporteUsuarios() {
  const [reporte, setReporte] = useState([]);
  const [filtros, setFiltros] = useState({
    pais_residencia: '',
    ciudad_residencia: '',
    tipo_documento: '',
    estado_documento: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReporte();
  }, []);

  const loadReporte = async () => {
    try {
      setLoading(true);
      const response = await reporteService.getReporteUsuarios(filtros);
      setReporte(response.data.data);
    } catch (error) {
      console.error('Error al cargar reporte:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFiltros(prev => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    loadReporte();
  };

  const handleClearFilters = () => {
    setFiltros({
      pais_residencia: '',
      ciudad_residencia: '',
      tipo_documento: '',
      estado_documento: ''
    });
    setTimeout(() => loadReporte(), 100);
  };

  const exportToCSV = () => {
    const headers = ['Nombre Completo', 'País de Residencia', 'Ciudad de Residencia', 'Tipo de Documento', 'Número de Documento', 'Estado'];
    const rows = reporte.map(item => [
      item.nombre_completo,
      item.pais_residencia,
      item.ciudad_residencia,
      item.tipo_documento,
      item.numero_documento,
      item.estado_documento
    ]);

    let csvContent = headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `reporte_usuarios_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2>📊 Reporte de Usuarios</h2>
        </div>
        <p>
          Este reporte muestra el nombre del país, la ciudad de residencia, el nombre de la persona,
          el tipo de documento y el número de documento.
        </p>

        <form onSubmit={handleSearch}>
          <div className="form-row">
            <div className="form-group">
              <label>País de Residencia</label>
              <input
                type="text"
                name="pais_residencia"
                className="form-control"
                value={filtros.pais_residencia}
                onChange={handleFilterChange}
                placeholder="Ej: Colombia"
              />
            </div>
            <div className="form-group">
              <label>Ciudad de Residencia</label>
              <input
                type="text"
                name="ciudad_residencia"
                className="form-control"
                value={filtros.ciudad_residencia}
                onChange={handleFilterChange}
                placeholder="Ej: Bogotá"
              />
            </div>
            <div className="form-group">
              <label>Tipo de Documento</label>
              <input
                type="text"
                name="tipo_documento"
                className="form-control"
                value={filtros.tipo_documento}
                onChange={handleFilterChange}
                placeholder="Ej: Pasaporte"
              />
            </div>
            <div className="form-group">
              <label>Estado del Documento</label>
              <input
                type="text"
                name="estado_documento"
                className="form-control"
                value={filtros.estado_documento}
                onChange={handleFilterChange}
                placeholder="Ej: Activo"
              />
            </div>
          </div>
          <div className="btn-group">
            <button type="submit" className="btn btn-primary">
              🔍 Filtrar
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleClearFilters}
            >
              🔄 Limpiar Filtros
            </button>
            {reporte.length > 0 && (
              <button
                type="button"
                className="btn btn-success"
                onClick={exportToCSV}
              >
                📥 Exportar a CSV
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Resultados ({reporte.length})</h2>
        </div>

        {loading ? (
          <div className="loading">Cargando reporte</div>
        ) : reporte.length === 0 ? (
          <p>No se encontraron resultados con los filtros aplicados</p>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Nombre Completo</th>
                  <th>País de Residencia</th>
                  <th>Ciudad de Residencia</th>
                  <th>Tipo de Documento</th>
                  <th>Número de Documento</th>
                  <th>Estado</th>
                  <th>Contacto</th>
                </tr>
              </thead>
              <tbody>
                {reporte.map((item, index) => (
                  <tr key={index}>
                    <td>{item.nombre_completo}</td>
                    <td>{item.pais_residencia}</td>
                    <td>{item.ciudad_residencia}</td>
                    <td>{item.tipo_documento}</td>
                    <td>{item.numero_documento}</td>
                    <td>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '0.85rem',
                        backgroundColor: item.estado_documento === 'Activo' ? '#d4edda' : '#f8d7da',
                        color: item.estado_documento === 'Activo' ? '#155724' : '#721c24'
                      }}>
                        {item.estado_documento}
                      </span>
                    </td>
                    <td>
                      {item.telefono && <div>📞 {item.telefono}</div>}
                      {item.correo && <div>✉️ {item.correo}</div>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReporteUsuarios;
