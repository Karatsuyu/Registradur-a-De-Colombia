import { NavLink } from 'react-router-dom';

function Navigation() {
  return (
    <nav className="nav">
      <div className="nav-content">
        <NavLink to="/" className="nav-link" end>
          🏠 Inicio
        </NavLink>
        <NavLink to="/registro" className="nav-link">
          ➕ Registrar Persona
        </NavLink>
        <NavLink to="/consulta" className="nav-link">
          🔍 Consultar
        </NavLink>
        <NavLink to="/reportes/usuarios" className="nav-link">
          📊 Reporte Usuarios
        </NavLink>
        <NavLink to="/reportes/departamental" className="nav-link">
          📈 Reporte Departamental
        </NavLink>
      </div>
    </nav>
  );
}

export default Navigation;
