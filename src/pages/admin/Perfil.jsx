import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { extraerMensajeError } from '../../hooks/useCarga';
import CampoFormulario from '../../components/common/CampoFormulario';
import Boton from '../../components/common/Boton';
import Aviso from '../../components/common/Aviso';

export function Perfil() {
  const { usuario, actualizarPerfil } = useAuth();

  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    rut: '',
    telefono: '',
    direccion: '',
    password: '',
  });
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState(null);

  useEffect(() => {
    if (usuario) {
      setForm({
        nombre: usuario.nombre || '',
        apellido: usuario.apellido || '',
        rut: usuario.rut || '',
        telefono: usuario.telefono || '',
        direccion: usuario.direccion || '',
        password: '',
      });
    }
  }, [usuario]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre.trim()) {
      setAviso({ tipo: 'error', mensaje: 'El nombre es obligatorio.' });
      return;
    }

    setGuardando(true);
    setAviso(null);
    try {
      await actualizarPerfil({
        nombre: form.nombre.trim(),
        apellido: form.apellido.trim(),
        rut: form.rut.trim(),
        telefono: form.telefono.trim(),
        direccion: form.direccion.trim(),
        password: form.password ? form.password : null,
      });
      setForm((prev) => ({ ...prev, password: '' }));
      setAviso({ tipo: 'exito', mensaje: 'Tu perfil ha sido actualizado exitosamente.' });
    } catch (err) {
      setAviso({ tipo: 'error', mensaje: extraerMensajeError(err) });
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div style={{ maxWidth: '680px', margin: '20px auto' }}>
      <div className="card border-0 shadow-sm p-4 bg-white" style={{ borderRadius: '12px' }}>
        <div className="d-flex justify-content-between align-items-center border-bottom pb-3 mb-3">
          <div>
            <h3 className="h4 fw-bold mb-1" style={{ color: '#ff6b9d' }}>
              👤 Mi Perfil de Usuario
            </h3>
            <p className="text-muted small mb-0">
              Correo: <strong>{usuario?.correo}</strong>
            </p>
          </div>
          <span className="badge bg-dark px-3 py-2">{usuario?.rol}</span>
        </div>

        {aviso && (
          <Aviso
            tipo={aviso.tipo}
            mensaje={aviso.mensaje}
            onCerrar={() => setAviso(null)}
          />
        )}

        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-12 col-md-6">
              <CampoFormulario
                name="nombre"
                etiqueta="Nombre"
                valor={form.nombre}
                onChange={handleChange}
                requerido
              />
            </div>
            <div className="col-12 col-md-6">
              <CampoFormulario
                name="apellido"
                etiqueta="Apellido"
                valor={form.apellido}
                onChange={handleChange}
              />
            </div>
            <div className="col-12 col-md-6">
              <CampoFormulario
                name="rut"
                etiqueta="RUT"
                valor={form.rut}
                onChange={handleChange}
              />
            </div>
            <div className="col-12 col-md-6">
              <CampoFormulario
                name="telefono"
                etiqueta="Teléfono"
                valor={form.telefono}
                onChange={handleChange}
              />
            </div>
            <div className="col-12">
              <CampoFormulario
                name="direccion"
                etiqueta="Dirección Predeterminada de Envío"
                valor={form.direccion}
                onChange={handleChange}
              />
            </div>
            <div className="col-12">
              <CampoFormulario
                name="password"
                etiqueta="Cambiar Contraseña (opcional)"
                tipo="password"
                placeholder="Dejar en blanco para mantener la contraseña actual"
                valor={form.password}
                onChange={handleChange}
              />
            </div>
          </div>

          <Boton tipo="submit" variante="primario" cargando={guardando} className="w-100 mt-2">
            💾 Guardar Cambios en mi Perfil
          </Boton>
        </form>
      </div>
    </div>
  );
}

export default Perfil;
