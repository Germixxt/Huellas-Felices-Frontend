import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatearPrecio } from '../../utils/validaciones';
import CartTable from '../../components/store/CartTable';
import Boton from '../../components/common/Boton';

export function Carrito() {
  const { items, totalItems, subtotal, total, actualizarCantidad, quitarDelCarrito, vaciarCarrito } = useCart();
  const navigate = useNavigate();

  return (
    <main style={{ maxWidth: '1100px', margin: '30px auto' }}>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-2">
        <div>
          <h1 className="h2 fw-bold mb-1" style={{ color: '#ff6b9d' }}>
            🛒 Carrito de Compras
          </h1>
          <p className="text-muted mb-0">
            Tienes {totalItems} artículo(s) seleccionado(s) en tu pedido.
          </p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={vaciarCarrito}
          >
            🗑️ Vaciar Carrito
          </button>
        )}
      </div>

      <CartTable
        items={items}
        onActualizarCantidad={actualizarCantidad}
        onQuitar={quitarDelCarrito}
      />

      {items.length > 0 ? (
        <div className="card border-0 shadow-sm p-4 mt-4 bg-light">
          <div className="row align-items-center g-3">
            <div className="col-12 col-md-6">
              <Link to="/productos" className="btn btn-outline-secondary">
                ← Seguir Comprando
              </Link>
            </div>
            <div className="col-12 col-md-6 text-md-end">
              <div className="mb-2 text-muted">
                Subtotal ({totalItems} productos): <strong>{formatearPrecio(subtotal)}</strong>
              </div>
              <h4 className="fw-bold mb-3">
                Total a Pagar: <span style={{ color: '#ff6b9d' }}>{formatearPrecio(total)}</span>
              </h4>
              <Boton
                variante="primario"
                tamano="lg"
                onClick={() => navigate('/checkout')}
              >
                💳 Proceder al Checkout →
              </Boton>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center mt-4">
          <Link to="/productos" className="btn btn-primary-hf text-decoration-none">
            🛍️ Explorar Productos
          </Link>
        </div>
      )}
    </main>
  );
}

export default Carrito;
