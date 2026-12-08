import { useNavigate } from 'react-router-dom';
import { useCarga } from '../../hooks/useCarga';
import productoService from '../../services/productoService';
import ProductList from '../../components/store/ProductList';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';

export function Ofertas() {
  const navigate = useNavigate();
  const {
    datos: ofertas,
    cargando,
    error,
    recargar,
  } = useCarga(() => productoService.listarOfertas(), [], { valorInicial: [] });

  return (
    <main style={{ maxWidth: '1240px', margin: '30px auto' }}>
      <div
        className="p-4 mb-4 rounded text-center text-white shadow-sm"
        style={{ background: 'linear-gradient(90deg, #e63946 0%, #ff6b9d 100%)' }}
      >
        <h1 className="fw-bold text-white mb-1">🔥 Ofertas Especiales Huellas Felices</h1>
        <p className="mb-0 text-white">
          Aprovecha precios rebajados en accesorios seleccionados para perros y gatos.
        </p>
      </div>

      <MensajeError mensaje={error} onReintentar={recargar} />

      {cargando ? (
        <Cargando texto="Buscando productos en oferta..." />
      ) : (
        <ProductList
          productos={ofertas || []}
          onVerDetalle={(p) => navigate(`/productos/${p.id}`)}
          mensajeVacio="En este momento no hay productos en oferta."
        />
      )}
    </main>
  );
}

export default Ofertas;
