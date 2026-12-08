import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useCarga, extraerMensajeError } from '../../hooks/useCarga';
import productoService from '../../services/productoService';
import categoriaService from '../../services/categoriaService';
import { formatearPrecio } from '../../utils/validaciones';
import FormularioProducto from '../../components/admin/FormularioProducto';
import ImagenProducto from '../../components/common/ImagenProducto';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';
import Aviso from '../../components/common/Aviso';
import ModalConfirmacion from '../../components/common/ModalConfirmacion';
import Boton from '../../components/common/Boton';

export function ProductosAdmin() {
  const { esAdmin } = useAuth();

  const {
    datos: productos,
    cargando,
    error,
    recargar,
  } = useCarga(() => productoService.listar(), [], { valorInicial: [] });

  const { datos: categorias } = useCarga(() => categoriaService.listarTodas(), [], { valorInicial: [] });

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [productoEditando, setProductoEditando] = useState(null);
  const [productoAEliminar, setProductoAEliminar] = useState(null);
  const [guardando, setGuardando] = useState(false);
  const [aviso, setAviso] = useState(null);
  const [soloCriticos, setSoloCriticos] = useState(false);

  const handleNuevo = () => {
    setProductoEditando(null);
    setMostrarFormulario(true);
  };

  const handleEditar = (prod) => {
    setProductoEditando(prod);
    setMostrarFormulario(true);
  };

  const handleGuardar = async (payload) => {
    setGuardando(true);
    setAviso(null);
    try {
      if (productoEditando) {
        await productoService.actualizar(productoEditando.id, payload);
        setAviso({ tipo: 'exito', mensaje: `Producto "${payload.nombre}" actualizado correctamente.` });
      } else {
        await productoService.crear(payload);
        setAviso({ tipo: 'exito', mensaje: `Producto "${payload.nombre}" creado exitosamente.` });
      }
      setMostrarFormulario(false);
      setProductoEditando(null);
      recargar();
    } catch (err) {
      setAviso({ tipo: 'error', mensaje: extraerMensajeError(err) });
    } finally {
      setGuardando(false);
    }
  };

  const handleConfirmarEliminar = async () => {
    if (!productoAEliminar) return;
    try {
      await productoService.eliminar(productoAEliminar.id);
      setAviso({
        tipo: 'exito',
        mensaje: `Producto "${productoAEliminar.nombre}" eliminado del catálogo.`,
      });
      setProductoAEliminar(null);
      recargar();
    } catch (err) {
      setAviso({ tipo: 'error', mensaje: extraerMensajeError(err) });
      setProductoAEliminar(null);
    }
  };

  const listaVisible = soloCriticos
    ? (productos || []).filter((p) => p.critico)
    : productos || [];

  return (
    <div>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-3 gap-2">
        <div>
          <h3 className="h4 fw-bold mb-1">📦 Catálogo e Inventario de Productos</h3>
          <p className="text-muted small mb-0">
            {esAdmin
              ? 'Crea, edita, actualiza precios de oferta y controla el stock crítico en tiempo real.'
              : 'Vista de consulta de inventario y stock disponible para personal de ventas.'}
          </p>
        </div>

        <div className="d-flex align-items-center gap-2">
          <div className="form-check form-switch me-2">
            <input
              id="switchCriticos"
              type="checkbox"
              className="form-check-input"
              checked={soloCriticos}
              onChange={(e) => setSoloCriticos(e.target.checked)}
            />
            <label htmlFor="switchCriticos" className="form-check-label small fw-semibold">
              ⚠️ Solo Stock Crítico
            </label>
          </div>

          {esAdmin && (
            <Boton variante="primario" onClick={handleNuevo}>
              ➕ Nuevo Producto
            </Boton>
          )}
        </div>
      </div>

      {aviso && (
        <Aviso
          tipo={aviso.tipo}
          mensaje={aviso.mensaje}
          onCerrar={() => setAviso(null)}
        />
      )}

      {esAdmin && mostrarFormulario && (
        <FormularioProducto
          productoInicial={productoEditando}
          categorias={categorias || []}
          cargando={guardando}
          onSubmit={handleGuardar}
          onCancelar={() => {
            setMostrarFormulario(false);
            setProductoEditando(null);
          }}
        />
      )}

      <MensajeError mensaje={error} onReintentar={recargar} />

      {cargando ? (
        <Cargando texto="Cargando productos..." />
      ) : (
        <div className="card border-0 shadow-sm p-3 bg-white" style={{ borderRadius: '12px' }}>
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead style={{ backgroundColor: '#ff6b9d', color: 'white' }}>
                <tr>
                  <th>Imagen</th>
                  <th>Código</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th className="text-end">Precio Normal</th>
                  <th className="text-end">Oferta</th>
                  <th className="text-center">Stock</th>
                  {esAdmin && <th className="text-center">Acciones</th>}
                </tr>
              </thead>
              <tbody>
                {listaVisible.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <ImagenProducto
                        src={p.imagenUrl}
                        alt={p.nombre}
                        codigo={p.codigo}
                        style={{ width: '48px', height: '48px' }}
                      />
                    </td>
                    <td>
                      <span className="badge bg-secondary">{p.codigo}</span>
                    </td>
                    <td>
                      <strong>{p.nombre}</strong>
                      <small className="d-block text-muted">{p.especie}</small>
                    </td>
                    <td>
                      <span
                        className="badge rounded-pill"
                        style={{ backgroundColor: p.categoriaColor || '#ff6b9d', color: 'white' }}
                      >
                        {p.categoriaNombre}
                      </span>
                    </td>
                    <td className="text-end">{formatearPrecio(p.precio)}</td>
                    <td className="text-end">
                      {p.enOferta ? (
                        <span className="fw-bold text-danger">
                          🔥 {formatearPrecio(p.precioOferta)}
                        </span>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>
                    <td className="text-center">
                      <span
                        className={`badge rounded-pill ${
                          p.critico ? 'bg-danger' : 'bg-success'
                        }`}
                      >
                        {p.stock} {p.critico ? '⚠️ Crítico' : 'OK'}
                      </span>
                    </td>
                    {esAdmin && (
                      <td className="text-center">
                        <div className="d-inline-flex gap-2">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary"
                            onClick={() => handleEditar(p)}
                          >
                            ✏️ Editar
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => setProductoAEliminar(p)}
                          >
                            🗑️ Eliminar
                          </button>
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {esAdmin && (
        <ModalConfirmacion
          abierto={Boolean(productoAEliminar)}
          titulo="Eliminar Producto"
          mensaje={`¿Deseas eliminar el producto "${productoAEliminar?.nombre}" (${productoAEliminar?.codigo}) del catálogo?`}
          textoConfirmar="Sí, eliminar"
          onConfirmar={handleConfirmarEliminar}
          onCancelar={() => setProductoAEliminar(null)}
        />
      )}
    </div>
  );
}

export default ProductosAdmin;
