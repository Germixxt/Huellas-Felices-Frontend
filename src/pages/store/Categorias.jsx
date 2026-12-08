import { useNavigate } from 'react-router-dom';
import { useCarga } from '../../hooks/useCarga';
import categoriaService from '../../services/categoriaService';
import productoService from '../../services/productoService';
import CategoryCard from '../../components/store/CategoryCard';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';

export function Categorias() {
  const navigate = useNavigate();
  const {
    datos: categorias,
    cargando,
    error,
    recargar,
  } = useCarga(() => categoriaService.listarTodas(), [], { valorInicial: [] });

  const { datos: productos } = useCarga(() => productoService.listar(), [], { valorInicial: [] });

  const contarPorCategoria = (catId) =>
    (productos || []).filter((p) => p.categoriaId === catId).length;

  return (
    <main style={{ maxWidth: '1200px', margin: '30px auto' }}>
      <div className="text-center mb-4">
        <h1 className="fw-bold mb-1" style={{ color: '#ff6b9d' }}>
          🏷️ Categorías de la Tienda
        </h1>
        <p className="text-muted">
          Explora nuestras líneas especializadas para el bienestar, paseo, alimentación y descanso de tu mascota.
        </p>
      </div>

      <MensajeError mensaje={error} onReintentar={recargar} />

      {cargando ? (
        <Cargando texto="Cargando categorías..." />
      ) : (
        <div className="row g-4">
          {(categorias || []).map((cat) => (
            <div key={cat.id} className="col-12 col-sm-6 col-md-4">
              <CategoryCard
                categoria={cat}
                cantidadProductos={contarPorCategoria(cat.id)}
                onClick={() => navigate(`/productos?categoriaId=${cat.id}`)}
              />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default Categorias;
