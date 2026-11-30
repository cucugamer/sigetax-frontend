import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom'; // <-- Agregamos Link

export default function Login() {
  const [correo, setCorreo] = useState('juan@test.com');
  const [password, setPassword] = useState('Password123');
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Nota: Si aún tienes localhost aquí, cámbialo por tu URL de Render
      const response = await axios.post('https://sigetax-backend.onrender.com/api/v1/auth/login', {
        correo_electronico: correo,
        password: password
      });
      
      const usuarioLogueado = response.data.data.usuario;
      const tokenRecibido = response.data.data.token;

      localStorage.setItem('token', tokenRecibido);
      localStorage.setItem('usuario', JSON.stringify(usuarioLogueado));
      
      setMensaje(`¡Bienvenido ${usuarioLogueado.nombre_completo}!`);
      
      setTimeout(() => {
        if (usuarioLogueado.rol === 'taxista') {
          navigate('/taxista');
        } else if (usuarioLogueado.rol === 'administrador') {
          navigate('/admin'); 
        } else {
          navigate('/dashboard');
        }
      }, 1000);

    } catch (error) {
      setMensaje(error.response?.data?.error?.mensaje || 'Error al conectar');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', textAlign: 'center', fontFamily: 'sans-serif', color: 'white' }}>
      <h1>🚕 SIGETAX</h1>
      <h3>Iniciar Sesión</h3>
      
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} placeholder="Correo" style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }} />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contraseña" style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#333', color: 'white' }} />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#007BFF', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Entrar</button>
      </form>

      {mensaje && <p style={{ marginTop: '20px', fontWeight: 'bold', color: mensaje.includes('Bienvenido') ? '#28a745' : '#ff4d4d' }}>{mensaje}</p>}

      {/* 👇 NUEVO ENLACE DE REGISTRO */}
      <p style={{ marginTop: '30px', fontSize: '14px', color: '#aaa' }}>
        ¿No tienes cuenta? <Link to="/registro" style={{ color: '#007BFF', fontWeight: 'bold', textDecoration: 'none' }}>Regístrate aquí</Link>
      </p>
    </div>
  );
}