import { Link, useLocation } from 'react-router-dom';
import DetalleOrden from '../../components/store/DetalleOrden';

export function CompraExitosa() {
  const location = useLocation();
  const boleta = location.state?.boleta || null;

  return (
    <main style={{ maxWidth: '850px', margin: '30px auto' }}>
      <div className="text-center mb-4">
        <div className="display-3 mb-2">🎉🐾</div>
        <h1 className="fw-bold" style={{ color: '#2a9d8f' }}>
          ¡Compra Realizada con Éxito!
        </h1>
        <p className="text-muted">
          Gracias por confiar en <strong>Huellas Felices PetShop</strong>. Hemos descontado el stock y emitido tu boleta electrónica.
        </p>
      </div>

      {boleta ? (
        <DetalleOrden boleta={boleta} />
      ) : (
        <div className="alert alert-success text-center">
          Tu orden fue procesada exitosamente. Puedes revisar el comprobante en la sección <strong>Mis Compras</strong>.
        </div>
      )}

      <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
        <Link to="/mis-compras" className="btn btn-primary-hf text-decoration-none">
          🧾 Ver Mis Compras
        </Link>
        <Link to="/productos" className="btn btn-outline-secondary">
          🛍️ Volver al Catálogo
        </Link>
      </div>
    </main>
  );
}

export default CompraExitosa;
