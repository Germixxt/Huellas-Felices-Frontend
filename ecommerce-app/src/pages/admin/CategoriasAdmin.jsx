import { useState } from 'react';
import { useCarga, extraerMensajeError } from '../../hooks/useCarga';
import categoriaService from '../../services/categoriaService';
import CampoFormulario from '../../components/common/CampoFormulario';
import Boton from '../../components/common/Boton';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';
import Aviso from '../../components/common/Aviso';
import ModalConfirmacion from '../../components/common/ModalConfirmacion';

const FORM_INICIAL = {
  nombre: '',
  descripcion: '',
  color: '#ff6b9d',
  icono: '🐾',
};

export function CategoriasAdmin() {
  const {
    datos: categorias,
    cargando,
    error,
    recargar,
  } = useCarga(() => categoriaService.listarTodas(), [], { valorInicial: [] });

  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState(FORM_INICIAL);
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState(null);
  const [categoriaAEliminar, setCategoriaAEliminar] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleEditar = (cat) => {
    setEditando(cat);
    setForm({
      nombre: cat.nombre || '',
      descripcion: cat.descripcion || '',
      color: cat.color || '#ff6b9d',
      icono: cat.icono || '🐾',
    });
  };

  const handleCancelar = () => {
    setEditando(null);
    setForm(FORM_INICIAL);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre.trim()) {
      setAviso({ tipo: 'error', mensaje: 'El nombre de la categoría es obligatorio.' });
      return;
    }

    setGuardando(true);
    setAviso(null);
    try {
      if (editando) {
        await categoriaService.actualizar(editando.id, form);
        setAviso({ tipo: 'exito', mensaje: `Categoría "${form.nombre}" actualizada.` });
      } else {
        await categoriaService.crear(form);
        setAviso({ tipo: 'exito', mensaje: `Categoría "${form.nombre}" creada.` });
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
    if (!categoriaAEliminar) return;
    try {
      await categoriaService.eliminar(categoriaAEliminar.id);
      setAviso({ tipo: 'exito', mensaje: `Categoría "${categoriaAEliminar.nombre}" eliminada.` });
      setCategoriaAEliminar(null);
      recargar();
    } catch (err) {
      setAviso({ tipo: 'error', mensaje: extraerMensajeError(err) });
      setCategoriaAEliminar(null);
    }
  };

  return (
    <div>
      <h3 className="h4 fw-bold mb-1">🏷️ Gestión de Categorías</h3>
      <p className="text-muted small mb-3">
        Administra las categorías del catálogo de productos para mascotas.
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
          <form onSubmit={handleSubmit} className="card border-0 shadow-sm p-4 bg-white">
            <h5 className="fw-bold mb-3" style={{ color: '#ff6b9d' }}>
              {editando ? `✏️ Editar: ${editando.nombre}` : '➕ Nueva Categoría'}
            </h5>

            <CampoFormulario
              name="nombre"
              etiqueta="Nombre"
              placeholder="Ej: Higiene y Belleza"
              valor={form.nombre}
              onChange={handleChange}
              requerido
            />

            <CampoFormulario
              name="descripcion"
              etiqueta="Descripción"
              tipo="textarea"
              filas={2}
              placeholder="Descripción breve de la categoría"
              valor={form.descripcion}
              onChange={handleChange}
            />

            <div className="row g-2">
              <div className="col-6">
                <CampoFormulario
                  name="icono"
                  etiqueta="Emoji / Ícono"
                  placeholder="🐾"
                  valor={form.icono}
                  onChange={handleChange}
                />
              </div>
              <div className="col-6">
                <CampoFormulario
                  name="color"
                  etiqueta="Color Hex"
                  tipo="color"
                  valor={form.color}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="d-flex gap-2 mt-2">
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
            <Cargando texto="Cargando categorías..." />
          ) : (
            <div className="card border-0 shadow-sm p-3 bg-white">
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead style={{ backgroundColor: '#ff6b9d', color: 'white' }}>
                    <tr>
                      <th>ID</th>
                      <th>Categoría</th>
                      <th>Descripción</th>
                      <th className="text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {(categorias || []).map((c) => (
                      <tr key={c.id}>
                        <td>#{c.id}</td>
                        <td>
                          <span
                            className="badge rounded-pill px-3 py-2"
                            style={{ backgroundColor: c.color || '#ff6b9d', color: 'white' }}
                          >
                            {c.icono} {c.nombre}
                          </span>
                        </td>
                        <td className="small text-muted">{c.descripcion}</td>
                        <td className="text-center">
                          <div className="d-inline-flex gap-2">
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-primary"
                              onClick={() => handleEditar(c)}
                            >
                              ✏️
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger"
                              onClick={() => setCategoriaAEliminar(c)}
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      <ModalConfirmacion
        abierto={Boolean(categoriaAEliminar)}
        titulo="Eliminar Categoría"
        mensaje={`¿Deseas eliminar la categoría "${categoriaAEliminar?.nombre}"?`}
        onConfirmar={handleEliminar}
        onCancelar={() => setCategoriaAEliminar(null)}
      />
    </div>
  );
}

export default CategoriasAdmin;
