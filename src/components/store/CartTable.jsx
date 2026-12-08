import { formatearPrecio } from '../../utils/validaciones';
import ImagenProducto from '../common/ImagenProducto';

export function CartTable({
  items = [],
  onActualizarCantidad,
  onQuitar,
}) {
  if (!items || items.length === 0) {
    return (
      <div className="text-center py-5 bg-light rounded border">
        <p className="fs-2 mb-2">🛒</p>
        <p className="text-muted mb-0">No hay productos en tu carrito.</p>
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle bg-white shadow-sm rounded overflow-hidden">
        <thead style={{ backgroundColor: '#ff6b9d', color: 'white' }}>
          <tr>
            <th>Producto</th>
            <th className="text-center">Precio Unitario</th>
            <th className="text-center">Cantidad</th>
            <th className="text-end">Subtotal</th>
            <th className="text-center">Acción</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const cantidad = Number(item.cantidad) || 1;
            const stockMax = item.stock !== undefined && item.stock !== null ? Number(item.stock) : 99;
            return (
              <tr key={item.id}>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <ImagenProducto
                      src={item.imagenUrl || item.imagen}
                      alt={item.nombre}
                      codigo={item.codigo}
                      style={{ width: '55px', height: '55px' }}
                    />
                    <div>
                      <strong className="d-block">{item.nombre}</strong>
                      {item.codigo && <small className="text-muted">Código: {item.codigo}</small>}
                    </div>
                  </div>
                </td>
                <td className="text-center fw-semibold">{formatearPrecio(item.precio)}</td>
                <td className="text-center">
                  <div className="d-inline-flex align-items-center gap-2">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      aria-label={`Disminuir cantidad de ${item.nombre}`}
                      onClick={() => onActualizarCantidad && onActualizarCantidad(item.id, cantidad - 1)}
                    >
                      −
                    </button>
                    <span className="fw-bold px-2">{cantidad}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-secondary"
                      disabled={cantidad >= stockMax}
                      aria-label={`Aumentar cantidad de ${item.nombre}`}
                      onClick={() => onActualizarCantidad && onActualizarCantidad(item.id, cantidad + 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="small text-muted mt-1">Máx: {stockMax}</div>
                </td>
                <td className="text-end fw-bold" style={{ color: '#ff6b9d' }}>
                  {formatearPrecio(item.precio * cantidad)}
                </td>
                <td className="text-center">
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    aria-label={`Eliminar ${item.nombre}`}
                    onClick={() => onQuitar && onQuitar(item.id)}
                  >
                    🗑️ Quitar
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default CartTable;
