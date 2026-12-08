import { Link, useLocation } from 'react-router-dom';

export function PagoFallido() {
  const location = useLocation();
  const motivo = location.state?.motivo || 'No se pudo completar la transacción por falta de stock o error de validación.';

  return (
    <main style={{ maxWidth: '700px', margin: '40px auto' }} className="text-center">
      <div className="display-3 mb-2">⚠️🐾</div>
      <h1 className="fw-bold text-danger mb-2">No se pudo procesar tu compra</h1>
      <p className="text-secondary mb-4">{motivo}</p>

      <div className="d-flex justify-content-center gap-3">
        <Link to="/carrito" className="btn btn-primary-hf text-decoration-none">
          🛒 Revisar mi Carrito
        </Link>
        <Link to="/productos" className="btn btn-outline-secondary">
          🛍️ Volver al Catálogo
        </Link>
      </div>
    </main>
  );
}

export default PagoFallido;
