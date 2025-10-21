import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import RegistroPersona from './pages/RegistroPersona';
import ConsultaPersona from './pages/ConsultaPersona';
import ReporteUsuarios from './pages/ReporteUsuarios';
import ReporteDepartamental from './pages/ReporteDepartamental';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/registro" element={<RegistroPersona />} />
          <Route path="/consulta" element={<ConsultaPersona />} />
          <Route path="/reportes/usuarios" element={<ReporteUsuarios />} />
          <Route path="/reportes/departamental" element={<ReporteDepartamental />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
