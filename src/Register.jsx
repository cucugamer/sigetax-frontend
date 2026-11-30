import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [rol, setRol] = useState('pasajero');
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState(false);

  // Campos comunes
  const [formData, setFormData] = useState({
    nombre_completo: '',
    correo_electronico: '',
    telefono: '',
    password: '',
    // Campos de taxista
    numero_concesion: '',
    numero_placa: '',
    modelo_vehiculo: '',
    color: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMensaje('');
    setError(false);

    try {
      const url = rol === 'pasajero' 
        ? 'https://sigetax-backend.onrender.com/api/v1/auth/registro/pasajero'
        : 'https://sigetax-backend.onrender.com/api/v1/auth/registro/taxista';

      await axios.post(url, formData);
      
      setMensaje('¡Registro exitoso! Redirigiendo al Login...');
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      setError(true);
      setMensaje(err.response?.data?.error?.mensaje || 'Error al registrar. Revisa los datos.');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', padding: '20px', fontFamily: 'sans-serif', backgroundColor: '#1e1e1e', color: 'white', borderRadius: '10px' }}>
      <h2 style={{ textAlign: 'center' }}>🚕 SIGETAX - Registro</h2>
      
      {/* Selector de Rol */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
        <button 
          type="button" 
          onClick={() => setRol('pasajero')}
          style={{ padding: '10px', backgroundColor: rol === 'pasajero' ? '#007BFF' : '#444', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', flex: 1 }}
        >
          Soy Pasajero
        </button>
        <button 
          type="button" 
          onClick={() => setRol('taxista')}
          style={{ padding: '10px', backgroundColor: rol === 'taxista' ? '#28a745' : '#444', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', flex: 1 }}
        >
          Soy Taxista
        </button>
      </div>

      <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="text" name="nombre_completo" placeholder="Nombre Completo" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }} />
        <input type="email" name="correo_electronico" placeholder="Correo Electrónico" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }} />
        <input type="text" name="telefono" placeholder="Teléfono" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }} />
        <input type="password" name="password" placeholder="Contraseña" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }} />

        {/* Campos condicionales para Taxistas */}
        {rol === 'taxista' && (
          <div style={{ borderTop: '1px solid #444', paddingTop: '15px', marginTop: '5px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h4 style={{ margin: 0, color: '#28a745' }}>Datos del Vehículo</h4>
            <input type="text" name="numero_concesion" placeholder="Número de Concesión" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }} />
            <input type="text" name="numero_placa" placeholder="Placa del Vehículo" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }} />
            <input type="text" name="modelo_vehiculo" placeholder="Modelo (Ej. Nissan Versa)" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }} />
            <input type="text" name="color" placeholder="Color del Vehículo" onChange={handleChange} required style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }} />
          </div>
        )}

        <button type="submit" style={{ padding: '12px', backgroundColor: '#007BFF', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', marginTop: '10px' }}>
          Registrarme
        </button>
      </form>

      {mensaje && <p style={{ textAlign: 'center', color: error ? '#ff4d4d' : '#28a745', marginTop: '15px' }}>{mensaje}</p>}

      <p style={{ textAlign: 'center', marginTop: '20px', fontSize: '14px' }}>
        ¿Ya tienes cuenta? <Link to="/" style={{ color: '#007BFF' }}>Inicia Sesión aquí</Link>
      </p>
    </div>
  );
}