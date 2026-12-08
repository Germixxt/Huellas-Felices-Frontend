import { Link } from 'react-router-dom';
import { useCarga } from '../../hooks/useCarga';
import boletaService from '../../services/boletaService';
import DetalleOrden from '../../components/store/DetalleOrden';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';

export function MisCompras() {
  const {
    datos: boletas,
    cargando,
    error,
    recargar,
  } = useCarga(() => boletaService.listarMisBoletas(), [], { valorInicial: [] });

  return (
    <main style={{ maxWidth: '1000px', margin: '30px auto' }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="h2 fw-bold mb-1" style={{ color: '#ff6b9d' }}>
            🧾 Mis Compras y Boletas
          </h1>
          <p className="text-muted mb-0">
            Historial de pedidos realizados con tu cuenta en Huellas Felices.
          </p>
        </div>
        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={recargar}>
          🔄 Actualizar
        </button>
      </div>

      <MensajeError mensaje={error} onReintentar={recargar} />

      {cargando ? (
        <Cargando texto="Cargando tu historial de compras..." />
      ) : !boletas || boletas.length === 0 ? (
        <div className="text-center py-5 bg-light rounded border">
          <p className="fs-1 mb-2">🛍️</p>
          <p className="text-muted mb-3">Aún no registras compras en tu cuenta.</p>
          <Link to="/productos" className="btn btn-primary-hf text-decoration-none">
            Ir a la Tienda
          </Link>
        </div>
      ) : (
        boletas.map((boleta) => <DetalleOrden key={boleta.id} boleta={boleta} />)
      )}
    </main>
  );
}

export default MisCompras;
