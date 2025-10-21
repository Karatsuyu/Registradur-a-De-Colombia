import { useEffect, useState } from 'react';
import { reporteService } from '../services/services';

function Home() {
  const [estadisticas, setEstadisticas] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEstadisticas();
  }, []);

  const loadEstadisticas = async () => {
    try {
      const response = await reporteService.getEstadisticas();
      setEstadisticas(response.data.data);
    } catch (error) {
      console.error('Error al cargar estadísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Cargando estadísticas</div>;
  }

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h2>Bienvenido al Sistema de Registraduría Nacional</h2>
        </div>
        <p>
          Este sistema permite gestionar la información de las personas registradas
          en Colombia, incluyendo sus documentos de identidad y generar reportes
          estadísticos.
        </p>
      </div>

      {estadisticas && (
        <>
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-value">{estadisticas.total_personas}</div>
              <div className="stat-label">Personas Registradas</div>
            </div>
            <div className="stat-card">
              <div className="stat-value">{estadisticas.total_documentos}</div>
              <div className="stat-label">Documentos Emitidos</div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2>Distribución por Sexo</h2>
            </div>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Sexo</th>
                    <th>Cantidad</th>
                  </tr>
                </thead>
                <tbody>
                  {estadisticas.distribucion_sexo.map((item, index) => (
                    <tr key={index}>
                      <td>{item.sexo}</td>
                      <td>{item.cantidad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2>Top 10 Departamentos</h2>
            </div>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Departamento</th>
                    <th>Cantidad de Personas</th>
                  </tr>
                </thead>
                <tbody>
                  {estadisticas.top_departamentos.map((item, index) => (
                    <tr key={index}>
                      <td>{item.departamento}</td>
                      <td>{item.cantidad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h2>Documentos por Tipo</h2>
            </div>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Tipo de Documento</th>
                    <th>Cantidad</th>
                  </tr>
                </thead>
                <tbody>
                  {estadisticas.documentos_por_tipo.map((item, index) => (
                    <tr key={index}>
                      <td>{item.tipo_documento}</td>
                      <td>{item.cantidad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
