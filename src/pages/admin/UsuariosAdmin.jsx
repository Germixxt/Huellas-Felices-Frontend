import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCarga, extraerMensajeError } from '../../hooks/useCarga';
import usuarioService from '../../services/usuarioService';
import { esRutValido } from '../../utils/validaciones';
import CampoFormulario from '../../components/common/CampoFormulario';
import Boton from '../../components/common/Boton';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';
import Aviso from '../../components/common/Aviso';
import ModalConfirmacion from '../../components/common/ModalConfirmacion';

const FORM_INICIAL = {
  nombre: '',
  apellido: '',
  correo: '',
  password: '',
  rut: '',
  telefono: '',
  direccion: '',
  rol: 'CLIENTE',
  activo: true,
};

export function UsuariosAdmin() {
  const { usuario: usuarioActual } = useAuth();
  const {
    datos: usuarios,
    cargando,
    error,
    recargar,
  } = useCarga(() => usuarioService.listarTodos(), [], { valorInicial: [] });

  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(FORM_INICIAL);
  const [errorRut, setErrorRut] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState(null);
  const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (name === 'rut' && errorRut) {
      setErrorRut('');
    }
  };

  const handleEditar = (u) => {
    setEditando(u);
    setErrorRut('');
    setForm({
      nombre: u.nombre || '',
      apellido: u.apellido || '',
      correo: u.correo || '',
      password: '',
      rut: u.rut || '',
      telefono: u.telefono || '',
      direccion: u.direccion || '',
      rol: u.rol || 'CLIENTE',
      activo: u.activo !== false,
    });
  };

  const handleCancelar = () => {
    setEditando(null);
    setErrorRut('');
    setForm(FORM_INICIAL);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.rut || !form.rut.trim()) {
      setErrorRut('El RUN chileno es obligatorio');
      return;
    }
    if (!esRutValido(form.rut)) {
      setErrorRut('El RUN chileno ingresado no es válido');
      return;
    }

    setGuardando(true);
    setAviso(null);
    try {
      if (editando) {
        await usuarioService.actualizar(editando.id, form);
        setAviso({ tipo: 'exito', mensaje: `Usuario "${form.correo}" actualizado.` });
      } else {
        await usuarioService.crear(form);
        setAviso({ tipo: 'exito', mensaje: `Usuario "${form.correo}" creado con rol ${form.rol}.` });
      }
      handleCancelar();
      recargar();
    } catch (err) {
      setAviso({ tipo: 'error', mensaje: extraerMensajeError(err) });
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async () => {
    if (!usuarioAEliminar) return;
    try {
      await usuarioService.eliminar(usuarioAEliminar.id);
      setAviso({ tipo: 'exito', mensaje: `Usuario "${usuarioAEliminar.correo}" eliminado.` });
      setUsuarioAEliminar(null);
      recargar();
    } catch (err) {
      setAviso({ tipo: 'error', mensaje: extraerMensajeError(err) });
      setUsuarioAEliminar(null);
    }
  };

  return (
    <div>
      <h3 className="h4 fw-bold mb-1">👥 Gestión de Usuarios y Roles (Exclusivo ADMIN)</h3>
      <p className="text-muted small mb-3">
        Administra las cuentas del sistema con validación de RUN chileno y asigna roles de ADMIN, VENDEDOR o CLIENTE.
      </p>

      {aviso && (
        <Aviso
          tipo={aviso.tipo}
          mensaje={aviso.mensaje}
          onCerrar={() => setAviso(null)}
        />
      )}

      <div className="row g-4">
        <div className="col-12 col-lg-4">
          <form onSubmit={handleSubmit} noValidate className="card border-0 shadow-sm p-4 bg-white">
            <h5 className="fw-bold mb-3" style={{ color: '#ff6b9d' }}>
              {editando ? `✏️ Editar: ${editando.correo}` : '➕ Crear Usuario'}
            </h5>

            <CampoFormulario
              name="nombre"
              etiqueta="Nombre"
              valor={form.nombre}
              onChange={handleChange}
              requerido
            />
            <CampoFormulario
              name="apellido"
              etiqueta="Apellido"
              valor={form.apellido}
              onChange={handleChange}
            />
            <CampoFormulario
              name="rut"
              etiqueta="RUN Chileno"
              placeholder="12345678-5"
              valor={form.rut}
              onChange={handleChange}
              error={errorRut}
              requerido
            />
            <CampoFormulario
              name="correo"
              etiqueta="Correo Electrónico"
              tipo="email"
              valor={form.correo}
              onChange={handleChange}
              requerido
            />
            <CampoFormulario
              name="password"
              etiqueta={editando ? 'Nueva Contraseña (opcional)' : 'Contraseña'}
              tipo="password"
              placeholder={editando ? 'Dejar vacío para mantener actual' : 'Mínimo 6 caracteres'}
              valor={form.password}
              onChange={handleChange}
              requerido={!editando}
            />
            <CampoFormulario
              name="rol"
              etiqueta="Rol del Usuario"
              tipo="select"
              valor={form.rol}
              onChange={handleChange}
              opciones={[
                { value: 'ADMIN', label: '👨‍💼 ADMIN (Control Total)' },
                { value: 'VENDEDOR', label: '👩‍💼 VENDEDOR (Consulta Productos y Órdenes)' },
                { value: 'CLIENTE', label: '🧑 CLIENTE (Compras)' },
              ]}
            />

            <div className="form-check form-switch mb-3">
              <input
                id="usuarioActivoCheck"
                name="activo"
                type="checkbox"
                className="form-check-input"
                checked={form.activo}
                onChange={handleChange}
              />
              <label htmlFor="usuarioActivoCheck" className="form-check-label fw-semibold">
                Cuenta Activa
              </label>
            </div>

            <div className="d-flex gap-2">
              <Boton tipo="submit" variante="primario" cargando={guardando} className="flex-grow-1">
                💾 {editando ? 'Actualizar' : 'Crear'}
              </Boton>
              {editando && (
                <Boton variante="oscuro" onClick={handleCancelar}>
                  Cancelar
                </Boton>
              )}
            </div>
          </form>
        </div>

        <div className="col-12 col-lg-8">
          <MensajeError mensaje={error} onReintentar={recargar} />
          {cargando ? (
            <Cargando texto="Cargando usuarios..." />
          ) : (
            <div className="card border-0 shadow-sm p-3 bg-white">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead style={{ backgroundColor: '#ff6b9d', color: 'white' }}>
                    <tr>
                      <th>Nombre / RUN</th>
                      <th>Correo</th>
                      <th className="text-center">Rol</th>
                      <th className="text-center">Estado</th>
                      <th className="text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(usuarios || []).map((u) => {
                      const esMiPropiaCuenta =
                        usuarioActual && u.correo?.toLowerCase() === usuarioActual.correo?.toLowerCase();
                      return (
                        <tr key={u.id}>
                          <td>
                            <strong>{u.nombre} {u.apellido}</strong>
                            <small className="d-block text-muted">RUN: {u.rut || '—'}</small>
                          </td>
                          <td>{u.correo}</td>
                          <td className="text-center">
                            <span
                              className={`badge ${
                                u.rol === 'ADMIN'
                                  ? 'bg-dark'
                                  : u.rol === 'VENDEDOR'
                                  ? 'bg-primary'
                                  : 'bg-secondary'
                              }`}
                            >
                              {u.rol}
                            </span>
                          </td>
                          <td className="text-center">
                            <span className={`badge ${u.activo ? 'bg-success' : 'bg-danger'}`}>
                              {u.activo ? 'Activo' : 'Inactivo'}
                            </span>
                          </td>
                          <td className="text-center">
                            <div className="d-inline-flex gap-2">
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-primary"
                                onClick={() => handleEditar(u)}
                              >
                                ✏️
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm btn-outline-danger"
                                disabled={esMiPropiaCuenta}
                                title={
                                  esMiPropiaCuenta
                                    ? 'No puedes eliminar tu propia cuenta de administrador'
                                    : 'Eliminar usuario'
                                }
                                onClick={() => setUsuarioAEliminar(u)}
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      <ModalConfirmacion
        abierto={Boolean(usuarioAEliminar)}
        titulo="Eliminar Usuario"
        mensaje={`¿Deseas eliminar al usuario "${usuarioAEliminar?.correo}"?`}
        onConfirmar={handleEliminar}
        onCancelar={() => setUsuarioAEliminar(null)}
      />
    </div>
  );
}

export default UsuariosAdmin;
