import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { validarLogin } from '../../utils/validaciones';
import { extraerMensajeError } from '../../hooks/useCarga';
import CampoFormulario from '../../components/common/CampoFormulario';
import Boton from '../../components/common/Boton';
import MensajeError from '../../components/common/MensajeError';

export function Login() {
  const { login, cargandoAuth } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ correo: '', password: '' });
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) setErrores((prev) => ({ ...prev, [name]: '' }));
    if (errorServidor) setErrorServidor('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validarLogin(form);
    if (Object.keys(errs).length > 0) {
      setErrores(errs);
      return;
    }

    try {
      const data = await login(form.correo.trim(), form.password);
      const destinoPrevio = location.state?.from;
      if (destinoPrevio) {
        navigate(destinoPrevio, { replace: true });
      } else if (data?.usuario?.rol === 'ADMIN') {
        navigate('/admin', { replace: true });
      } else if (data?.usuario?.rol === 'VENDEDOR') {
        navigate('/admin/ordenes', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch (err) {
      setErrorServidor(extraerMensajeError(err, 'Credenciales inválidas. Verifica tu correo y contraseña.'));
    }
  };

  const autocompletarDemo = (correo, password) => {
    setForm({ correo, password });
    setErrores({});
    setErrorServidor('');
  };

  return (
    <main style={{ maxWidth: '520px', margin: '40px auto' }}>
      <div className="text-center mb-4">
        <h1 className="h2 fw-bold mb-1" style={{ color: '#ff6b9d' }}>
          🔑 Iniciar Sesión
        </h1>
        <p className="text-muted">Accede a tu cuenta de Huellas Felices PetShop.</p>
      </div>

      <MensajeError mensaje={errorServidor} />

      <form onSubmit={handleSubmit} noValidate>
        <CampoFormulario
          name="correo"
          etiqueta="Correo Electrónico"
          tipo="email"
          placeholder="ejemplo@duoc.cl"
          valor={form.correo}
          onChange={handleChange}
          error={errores.correo}
          requerido
        />

        <CampoFormulario
          name="password"
          etiqueta="Contraseña"
          tipo="password"
          placeholder="Tu contraseña"
          valor={form.password}
          onChange={handleChange}
          error={errores.password}
          requerido
        />

        <Boton
          tipo="submit"
          variante="primario"
          cargando={cargandoAuth}
          className="w-100 py-2 mt-2"
        >
          Ingresar a mi Cuenta
        </Boton>
      </form>

      <div className="mt-4 pt-3 border-top">
        <p className="small text-muted fw-semibold mb-2 text-center">
          🧪 Cuentas de prueba rápidas:
        </p>
        <div className="d-flex flex-wrap justify-content-center gap-2">
          <button
            type="button"
            className="btn btn-sm btn-outline-dark"
            onClick={() => autocompletarDemo('admin@duoc.cl', 'admin123')}
          >
            👨‍💼 Admin (admin@duoc.cl)
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-primary"
            onClick={() => autocompletarDemo('camila@duoc.cl', 'camila123')}
          >
            👩‍💼 Vendedora (camila@duoc.cl)
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-success"
            onClick={() => autocompletarDemo('pedro@gmail.com', 'pedro123')}
          >
            🧑 Cliente (pedro@gmail.com)
          </button>
        </div>
      </div>

      <p className="text-center small text-muted mt-4 mb-0">
        ¿Aún no tienes cuenta?{' '}
        <Link to="/registro" className="fw-bold text-decoration-none" style={{ color: '#ff6b9d' }}>
          Regístrate aquí
        </Link>
      </p>
    </main>
  );
}

export default Login;
