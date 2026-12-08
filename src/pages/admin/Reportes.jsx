import { useCarga } from '../../hooks/useCarga';
import reporteService from '../../services/reporteService';
import { formatearPrecio } from '../../utils/validaciones';
import StatCard from '../../components/admin/StatCard';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';

export function Reportes() {
  const {
    datos: resumen,
    cargando,
    error,
    recargar,
  } = useCarga(() => reporteService.obtenerResumen(), []);

  if (cargando) {
    return <Cargando texto="Calculando reportes de ventas y valorización de inventario..." />;
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3 className="h4 fw-bold mb-1">📈 Reportes de Ventas e Inventario por Categoría</h3>
          <p className="text-muted small mb-0">
            Métricas consolidadas en tiempo real desde la base de datos MySQL.
          </p>
        </div>
        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={recargar}>
          🔄 Recalcular
        </button>
      </div>

      <MensajeError mensaje={error} onReintentar={recargar} />

      {resumen && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-12 col-md-4">
              <StatCard
                titulo="Ventas Acumuladas"
                valor={formatearPrecio(resumen.montoTotalVentas)}
                subtitulo={`En ${resumen.totalBoletas} boletas válidas`}
                icono="💵"
                color="#2a9d8f"
              />
            </div>
            <div className="col-12 col-md-4">
              <StatCard
                titulo="Ticket Promedio"
                valor={formatearPrecio(
                  resumen.totalBoletas > 0
                    ? Math.round(resumen.montoTotalVentas / resumen.totalBoletas)
                    : 0
                )}
                subtitulo="Promedio por compra"
                icono="🧾"
                color="#ff6b9d"
              />
            </div>
            <div className="col-12 col-md-4">
              <StatCard
                titulo="Valor Total Inventario"
                valor={formatearPrecio(
                  (resumen.inventarioPorCategoria || []).reduce(
                    (acc, c) => acc + (c.valorInventario || 0),
                    0
                  )
                )}
                subtitulo="Valorizado a precio final vigente"
                icono="🏦"
                color="#457b9d"
              />
            </div>
          </div>

          <div className="card border-0 shadow-sm p-4 bg-white" style={{ borderRadius: '12px' }}>
            <h5 className="fw-bold mb-3" style={{ color: '#ff6b9d' }}>
              📊 Distribución de Inventario por Categoría
            </h5>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead style={{ backgroundColor: '#ff6b9d', color: 'white' }}>
                  <tr>
                    <th>Categoría</th>
                    <th className="text-center">Productos Distintos</th>
                    <th className="text-center">Unidades en Stock</th>
                    <th className="text-end">Valorización Inventario</th>
                  </tr>
                </thead>
                <tbody>
                  {(resumen.inventarioPorCategoria || []).map((cat) => (
                    <tr key={cat.categoriaId}>
                      <td>
                        <span
                          className="badge rounded-pill px-3 py-2"
                          style={{ backgroundColor: cat.categoriaColor || '#ff6b9d', color: 'white' }}
                        >
                          {cat.categoriaNombre}
                        </span>
                      </td>
                      <td className="text-center fw-semibold">{cat.cantidadProductos}</td>
                      <td className="text-center">{cat.stockTotal} unidades</td>
                      <td className="text-end fw-bold" style={{ color: '#ff6b9d' }}>
                        {formatearPrecio(cat.valorInventario)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Reportes;
