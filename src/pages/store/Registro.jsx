import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { validarRegistro, esRutValido } from '../../utils/validaciones';
import { extraerMensajeError } from '../../hooks/useCarga';
import CampoFormulario from '../../components/common/CampoFormulario';
import Boton from '../../components/common/Boton';
import MensajeError from '../../components/common/MensajeError';

export function Registro() {
  const { registro, cargandoAuth } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    password: '',
    rut: '',
    telefono: '',
    direccion: '',
  });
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
    const errs = validarRegistro(form);
    if (!form.rut || !form.rut.trim()) {
      errs.rut = 'El RUN chileno es obligatorio';
    } else if (!esRutValido(form.rut)) {
      errs.rut = 'El RUN chileno ingresado no es válido';
    }
    if (Object.keys(errs).length > 0) {
      setErrores(errs);
      return;
    }

    try {
      await registro({
        nombre: form.nombre.trim(),
        apellido: form.apellido.trim(),
        correo: form.correo.trim(),
        password: form.password,
        rut: form.rut.trim(),
        telefono: form.telefono.trim(),
        direccion: form.direccion.trim(),
      });
      navigate('/productos', { replace: true });
    } catch (err) {
      setErrorServidor(extraerMensajeError(err, 'No fue posible completar el registro.'));
    }
  };

  return (
    <main style={{ maxWidth: '640px', margin: '35px auto' }}>
      <div className="text-center mb-4">
        <h1 className="h2 fw-bold mb-1" style={{ color: '#ff6b9d' }}>
          📝 Crear Cuenta en Huellas Felices
        </h1>
        <p className="text-muted">
          Regístrate para realizar compras con boleta electrónica y seguimiento de tus pedidos.
        </p>
      </div>

      <MensajeError mensaje={errorServidor} />

      <form onSubmit={handleSubmit} noValidate>
        <div className="row g-3">
          <div className="col-12 col-md-6">
            <CampoFormulario
              name="nombre"
              etiqueta="Nombre"
              placeholder="Ej: Pedro"
              valor={form.nombre}
              onChange={handleChange}
              error={errores.nombre}
              requerido
            />
          </div>
          <div className="col-12 col-md-6">
            <CampoFormulario
              name="apellido"
              etiqueta="Apellido"
              placeholder="Ej: González"
              valor={form.apellido}
              onChange={handleChange}
            />
          </div>
        </div>

        <CampoFormulario
          name="correo"
          etiqueta="Correo Electrónico"
          tipo="email"
          placeholder="tu@correo.cl"
          valor={form.correo}
          onChange={handleChange}
          error={errores.correo}
          requerido
        />

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <CampoFormulario
              name="password"
              etiqueta="Contraseña"
              tipo="password"
              placeholder="Mínimo 6 caracteres"
              valor={form.password}
              onChange={handleChange}
              error={errores.password}
              requerido
            />
          </div>
          <div className="col-12 col-md-6">
            <CampoFormulario
              name="rut"
              etiqueta="RUN Chileno"
              placeholder="12345678-5"
              valor={form.rut}
              onChange={handleChange}
              error={errores.rut}
              requerido
            />
          </div>
        </div>

        <div className="row g-3">
          <div className="col-12 col-md-6">
            <CampoFormulario
              name="telefono"
              etiqueta="Teléfono"
              placeholder="+56 9 1234 5678"
              valor={form.telefono}
              onChange={handleChange}
            />
          </div>
          <div className="col-12 col-md-6">
            <CampoFormulario
              name="direccion"
              etiqueta="Dirección de Despacho"
              placeholder="Av. Pedro de Valdivia 481, Providencia"
              valor={form.direccion}
              onChange={handleChange}
            />
          </div>
        </div>

        <Boton
          tipo="submit"
          variante="primario"
          cargando={cargandoAuth}
          className="w-100 py-2 mt-2"
        >
          🐾 Registrarme Ahora
        </Boton>
      </form>

      <p className="text-center small text-muted mt-4 mb-0">
        ¿Ya tienes una cuenta?{' '}
        <Link to="/login" className="fw-bold text-decoration-none" style={{ color: '#ff6b9d' }}>
          Inicia sesión aquí
        </Link>
      </p>
    </main>
  );
}

export default Registro;
