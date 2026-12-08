import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import boletaService from '../../services/boletaService';
import { extraerMensajeError } from '../../hooks/useCarga';
import { formatearPrecio } from '../../utils/validaciones';
import FormularioCheckout from '../../components/store/FormularioCheckout';
import MensajeError from '../../components/common/MensajeError';

export function Checkout() {
  const { items, total, vaciarCarrito } = useCart();
  const { usuario, autenticado } = useAuth();
  const navigate = useNavigate();

  const [procesando, setProcesando] = useState(false);
  const [errorCompra, setErrorCompra] = useState(null);

  if (items.length === 0) {
    return (
      <main className="text-center py-5">
        <h1 className="fw-bold mb-2" style={{ color: '#ff6b9d' }}>💳 Checkout</h1>
        <p className="text-muted mb-4">Tu carrito está vacío. Agrega productos antes de finalizar la compra.</p>
        <Link to="/productos" className="btn btn-primary-hf text-decoration-none">
          🛍️ Ver Productos
        </Link>
      </main>
    );
  }

  if (!autenticado) {
    return (
      <main className="text-center py-5" style={{ maxWidth: '650px' }}>
        <h2 className="fw-bold mb-2" style={{ color: '#ff6b9d' }}>🔐 Inicia Sesión para Finalizar tu Compra</h2>
        <p className="text-muted mb-4">
          Para emitir tu boleta electrónica y registrar el despacho de tus productos, necesitas iniciar sesión o crear una cuenta.
        </p>
        <div className="d-flex justify-content-center gap-3">
          <Link to="/login" state={{ from: '/checkout' }} className="btn btn-primary-hf text-decoration-none">
            🔑 Iniciar Sesión
          </Link>
          <Link to="/registro" className="btn btn-outline-secondary">
            📝 Crear Cuenta
          </Link>
        </div>
      </main>
    );
  }

  const handleConfirmarCompra = async ({ direccionEnvio, metodoPago }) => {
    setProcesando(true);
    setErrorCompra(null);

    try {
      const payload = {
        direccionEnvio,
        metodoPago,
        items: items.map((item) => ({
          productoId: Number(item.id),
          cantidad: Number(item.cantidad) || 1,
        })),
      };

      const boletaGenerada = await boletaService.crearCompra(payload);
      vaciarCarrito();
      navigate('/compra-exitosa', { state: { boleta: boletaGenerada }, replace: true });
    } catch (err) {
      const msg = extraerMensajeError(err, 'No fue posible procesar la compra.');
      setErrorCompra(msg);
      if (err?.response?.status === 409) {
        // Conflicto de stock
        navigate('/pago-fallido', { state: { motivo: msg } });
      }
    } finally {
      setProcesando(false);
    }
  };

  return (
    <main style={{ maxWidth: '1100px', margin: '30px auto' }}>
      <h1 className="h2 fw-bold mb-4" style={{ color: '#ff6b9d' }}>
        💳 Finalizar Compra (Checkout)
      </h1>

      <MensajeError mensaje={errorCompra} />

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <FormularioCheckout
            direccionInicial={usuario?.direccion || ''}
            cargando={procesando}
            onSubmit={handleConfirmarCompra}
          />
        </div>

        <div className="col-12 col-lg-5">
          <div className="card border-0 shadow-sm p-4 bg-light">
            <h4 className="fw-bold mb-3">🧾 Resumen de tu Pedido</h4>
            <ul className="list-group list-group-flush mb-3 rounded">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="list-group-item d-flex justify-content-between align-items-center bg-transparent px-0"
                >
                  <div>
                    <strong className="d-block">{item.nombre}</strong>
                    <small className="text-muted">
                      {item.cantidad} x {formatearPrecio(item.precio)}
                    </small>
                  </div>
                  <span className="fw-semibold">
                    {formatearPrecio(item.precio * item.cantidad)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-top pt-3 d-flex justify-content-between align-items-center">
              <span className="fs-5 fw-bold">Total a Pagar:</span>
              <span className="fs-4 fw-bold" style={{ color: '#ff6b9d' }}>
                {formatearPrecio(total)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Checkout;
