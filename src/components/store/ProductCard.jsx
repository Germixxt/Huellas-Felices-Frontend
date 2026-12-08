import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatearPrecio } from '../../utils/validaciones';
import ImagenProducto from '../common/ImagenProducto';

export function ProductCard({ producto, onVerDetalle }) {
  const { agregarAlCarrito } = useCart();

  if (!producto) return null;

  const sinStock = producto.stock !== undefined && producto.stock !== null && Number(producto.stock) <= 0;
  const precioFinal = producto.precioFinal ?? producto.precioOferta ?? producto.precio ?? 0;
  const enOferta = Boolean(producto.enOferta && producto.precioOferta && producto.precioOferta < producto.precio);

  const handleAgregar = () => {
    if (sinStock) return;
    agregarAlCarrito(producto, 1);
  };

  return (
    <div
      className="card h-100 shadow-sm border-0 position-relative"
      style={{ borderRadius: '12px', overflow: 'hidden', transition: 'transform 0.2s ease' }}
    >
      {enOferta && (
        <span
          className="badge position-absolute top-0 start-0 m-2"
          style={{ backgroundColor: '#e63946', zIndex: 2 }}
        >
          🔥 OFERTA
        </span>
      )}

      {producto.critico && !sinStock && (
        <span
          className="badge bg-warning text-dark position-absolute top-0 end-0 m-2"
          style={{ zIndex: 2 }}
        >
          ⚡ ¡Últimas {producto.stock}!
        </span>
      )}

      <div className="p-3 text-center bg-white" style={{ height: '165px' }}>
        <ImagenProducto
          src={producto.imagenUrl || producto.imagen}
          alt={producto.nombre}
          codigo={producto.codigo}
          style={{ width: '130px', height: '130px' }}
          onClick={() => onVerDetalle && onVerDetalle(producto)}
        />
      </div>

      <div className="card-body d-flex flex-column pt-2">
        <div className="d-flex justify-content-between align-items-center mb-1">
          <span
            className="badge rounded-pill"
            style={{ backgroundColor: producto.categoriaColor || '#ff6b9d', color: '#fff', fontSize: '0.7rem' }}
          >
            {producto.categoriaNombre || 'Mascotas'}
          </span>
          {producto.codigo && <small className="text-muted fw-semibold">{producto.codigo}</small>}
        </div>

        <h5 className="card-title fs-6 fw-bold mb-1">
          <Link
            to={`/productos/${producto.id}`}
            className="text-dark text-decoration-none"
          >
            {producto.nombre}
          </Link>
        </h5>

        <p className="card-text text-muted small flex-grow-1 mb-2" style={{ fontSize: '0.85rem' }}>
          {producto.descripcion
            ? producto.descripcion.length > 85
              ? `${producto.descripcion.slice(0, 85)}...`
              : producto.descripcion
            : 'Accesorio de alta calidad para tu mascota.'}
        </p>

        <div className="mt-auto pt-2 border-top">
          <div className="d-flex align-items-baseline justify-content-between mb-2">
            <div>
              <span className="fs-5 fw-bold" style={{ color: '#ff6b9d' }}>
                {formatearPrecio(precioFinal)}
              </span>
              {enOferta && (
                <small className="text-muted text-decoration-line-through ms-2">
                  {formatearPrecio(producto.precio)}
                </small>
              )}
            </div>
            <small className={sinStock ? 'text-danger fw-bold' : 'text-secondary'}>
              {sinStock ? 'Agotado' : `Stock: ${producto.stock ?? 10}`}
            </small>
          </div>

          <div className="d-flex gap-2">
            <button
              type="button"
              disabled={sinStock}
              onClick={handleAgregar}
              className="btn btn-sm flex-grow-1 fw-semibold"
              style={{
                backgroundColor: sinStock ? '#ccc' : '#ff6b9d',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
              }}
            >
              {sinStock ? 'Sin Stock' : '🛒 Añadir al Carrito'}
            </button>
            <Link
              to={`/productos/${producto.id}`}
              className="btn btn-sm btn-outline-secondary"
              title="Ver detalle"
            >
              👁️
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
