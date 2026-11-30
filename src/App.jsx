import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import Taxista from './Taxista';
import Admin from './Admin';
import RastreoPublico from './RastreoPublico';
import Register from './Register'; // <-- 1. Verifica que esta importación exista

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        {/* 2. Verifica que esta línea esté exacta (todo en minúsculas) */}
        <Route path="/registro" element={<Register />} /> 
        
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/taxista" element={<Taxista />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/rastreo/:token" element={<RastreoPublico />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;