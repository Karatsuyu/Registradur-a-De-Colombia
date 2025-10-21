import { useState, useEffect } from 'react';
import { reporteService } from '../services/services';

function ReporteDepartamental() {
  const [reporte, setReporte] = useState([]);
  const [filtros, setFiltros] = useState({
    departamento_residencia: '',
    sexo: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReporte();
  }, []);

  const loadReporte = async () => {
    try {
      setLoading(true);
      const response = await reporteService.getReporteDepartamental(filtros);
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
      departamento_residencia: '',
      sexo: ''
    });
    setTimeout(() => loadReporte(), 100);
  };

  const exportToCSV = () => {
    const headers = ['Departamento de Residencia', 'Nombre Completo', 'Sexo', 'Ciudad de Residencia'];
    const rows = reporte.map(item => [
      item.departamento_residencia,
      item.nombre_completo,
      item.sexo,
      item.ciudad_residencia
    ]);

    let csvContent = headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `reporte_departamental_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Agrupar por departamento
  const reporteAgrupado = reporte.reduce((acc, item) => {
    const dept = item.departamento_residencia;
    if (!acc[dept]) {
      acc[dept] = {
        total: 0,
        masculino: 0,
        femenino: 0,
        personas: []
      };
    }
    acc[dept].total++;
    if (item.sexo === 'Masculino') acc[dept].masculino++;
    if (item.sexo === 'Femenino') acc[dept].femenino++;
    acc[dept].personas.push(item);
    return acc;
  }, {});

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2>📈 Reporte Departamental</h2>
        </div>
        <p>
          Este reporte muestra el nombre del departamento, el nombre de la persona y el sexo,
          agrupado por departamento de residencia.
        </p>

        <form onSubmit={handleSearch}>
          <div className="form-row">
            <div className="form-group">
              <label>Departamento de Residencia</label>
              <input
                type="text"
                name="departamento_residencia"
                className="form-control"
                value={filtros.departamento_residencia}
                onChange={handleFilterChange}
                placeholder="Ej: Antioquia"
              />
            </div>
            <div className="form-group">
              <label>Sexo</label>
              <select
                name="sexo"
                className="form-control"
                value={filtros.sexo}
                onChange={handleFilterChange}
              >
                <option value="">Todos</option>
                <option value="Masculino">Masculino</option>
                <option value="Femenino">Femenino</option>
              </select>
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

      {/* Resumen por Departamento */}
      {!loading && Object.keys(reporteAgrupado).length > 0 && (
        <div className="card">
          <div className="card-header">
            <h2>Resumen por Departamento</h2>
          </div>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Departamento</th>
                  <th>Total Personas</th>
                  <th>Masculino</th>
                  <th>Femenino</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(reporteAgrupado).map(([dept, data]) => (
                  <tr key={dept}>
                    <td><strong>{dept}</strong></td>
                    <td>{data.total}</td>
                    <td>{data.masculino}</td>
                    <td>{data.femenino}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Listado Detallado */}
      <div className="card">
        <div className="card-header">
          <h2>Listado Detallado ({reporte.length} personas)</h2>
        </div>

        {loading ? (
          <div className="loading">Cargando reporte</div>
        ) : reporte.length === 0 ? (
          <p>No se encontraron resultados con los filtros aplicados</p>
        ) : (
          Object.entries(reporteAgrupado).map(([dept, data]) => (
            <div key={dept} style={{ marginBottom: '30px' }}>
              <h3 style={{
                color: 'var(--primary-color)',
                padding: '10px',
                backgroundColor: 'var(--bg-color)',
                borderLeft: '4px solid var(--primary-color)',
                marginBottom: '15px'
              }}>
                {dept} - {data.total} personas
              </h3>
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Nombre Completo</th>
                      <th>Sexo</th>
                      <th>Ciudad</th>
                      <th>Fecha de Registro</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.personas.map((item, index) => (
                      <tr key={index}>
                        <td>{item.nombre_completo}</td>
                        <td>
                          <span style={{
                            padding: '4px 8px',
                            borderRadius: '4px',
                            fontSize: '0.85rem',
                            backgroundColor: item.sexo === 'Masculino' ? '#d1ecf1' : '#f8d7da',
                            color: item.sexo === 'Masculino' ? '#0c5460' : '#721c24'
                          }}>
                            {item.sexo === 'Masculino' ? '👨 Masculino' : '👩 Femenino'}
                          </span>
                        </td>
                        <td>{item.ciudad_residencia}</td>
                        <td>{new Date(item.fecha_registro).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ReporteDepartamental;
