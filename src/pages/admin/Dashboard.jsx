import { Link } from 'react-router-dom';
import { useCarga } from '../../hooks/useCarga';
import reporteService from '../../services/reporteService';
import boletaService from '../../services/boletaService';
import productoService from '../../services/productoService';
import { formatearPrecio, formatearFecha } from '../../utils/validaciones';
import StatCard from '../../components/admin/StatCard';
import EstadoBoleta from '../../components/common/EstadoBoleta';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';

export function Dashboard() {
  const {
    datos: resumen,
    cargando: cargandoResumen,
    error: errorResumen,
    recargar: recargarResumen,
  } = useCarga(() => reporteService.obtenerResumen(), []);

  const {
    datos: boletas,
    cargando: cargandoBoletas,
  } = useCarga(() => boletaService.listarTodas(), [], { valorInicial: [] });

  const {
    datos: criticos,
  } = useCarga(() => productoService.listarCriticos(), [], { valorInicial: [] });

  if (cargandoResumen || cargandoBoletas) {
    return <Cargando texto="Cargando métricas reales del panel administrativo..." />;
  }

  return (
    <div>
      <MensajeError mensaje={errorResumen} onReintentar={recargarResumen} />

      {/* KPIs principales */}
      {resumen && (
        <div className="row g-3 mb-4">
          <div className="col-12 col-sm-6 col-lg-3">
            <StatCard
              titulo="Ingresos Totales"
              valor={formatearPrecio(resumen.montoTotalVentas)}
              subtitulo={`${resumen.totalBoletas} boletas emitidas`}
              icono="💰"
              color="#2a9d8f"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <StatCard
              titulo="Productos Activos"
              valor={resumen.totalProductos}
              subtitulo={`${resumen.productosEnOferta} en oferta actual`}
              icono="📦"
              color="#ff6b9d"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <StatCard
              titulo="Alerta Stock Crítico"
              valor={resumen.productosCriticos}
              subtitulo="Requieren reposición pronta"
              icono="⚠️"
              color="#e63946"
            />
          </div>
          <div className="col-12 col-sm-6 col-lg-3">
            <StatCard
              titulo="Usuarios Registrados"
              valor={resumen.totalUsuarios}
              subtitulo="Clientes y personal"
              icono="👥"
              color="#457b9d"
            />
          </div>
        </div>
      )}

      <div className="row g-4">
        {/* Tabla de últimas ventas reales (evolución de admin.html) */}
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm p-4 bg-white" style={{ borderRadius: '12px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="h5 fw-bold mb-0" style={{ color: '#ff6b9d' }}>
                🧾 Últimas Ventas Registradas
              </h4>
              <Link to="/admin/ordenes" className="btn btn-sm btn-outline-secondary">
                Ver todas las órdenes →
              </Link>
            </div>

            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead style={{ backgroundColor: '#ff6b9d', color: 'white' }}>
                  <tr>
                    <th>Boleta</th>
                    <th>Cliente</th>
                    <th>Fecha</th>
                    <th>Estado</th>
                    <th className="text-end">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {(boletas || []).slice(0, 6).map((b) => (
                    <tr key={b.id}>
                      <td>
                        <span className="badge bg-light text-dark border fw-bold">
                          {b.numeroBoleta}
                        </span>
                      </td>
                      <td>
                        <strong>{b.usuarioNombre || 'Cliente'}</strong>
                        <small className="d-block text-muted">{b.usuarioCorreo}</small>
                      </td>
                      <td className="small text-muted">{formatearFecha(b.fecha)}</td>
                      <td>
                        <EstadoBoleta estado={b.estado} />
                      </td>
                      <td className="text-end fw-bold" style={{ color: '#ff6b9d' }}>
                        {formatearPrecio(b.total)}
                      </td>
                    </tr>
                  ))}
                  {(!boletas || boletas.length === 0) && (
                    <tr>
                      <td colSpan={5} className="text-center text-muted py-4">
                        No hay ventas registradas aún.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Alertas de Stock Crítico */}
        <div className="col-12 col-lg-4">
          <div className="card border-0 shadow-sm p-4 bg-white h-100" style={{ borderRadius: '12px' }}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="h5 fw-bold mb-0 text-danger">
                ⚠️ Stock Crítico ({criticos?.length || 0})
              </h4>
              <Link to="/admin/productos" className="btn btn-sm btn-outline-danger">
                Reponer
              </Link>
            </div>

            {!criticos || criticos.length === 0 ? (
              <p className="text-muted small mb-0">
                ✅ Todo el inventario cuenta con stock saludable.
              </p>
            ) : (
              <ul className="list-group list-group-flush">
                {criticos.map((p) => (
                  <li
                    key={p.id}
                    className="list-group-item d-flex justify-content-between align-items-center px-0"
                  >
                    <div>
                      <strong className="d-block">{p.nombre}</strong>
                      <small className="text-muted">
                        Código: {p.codigo} | Mínimo: {p.stockCritico}
                      </small>
                    </div>
                    <span className="badge bg-danger rounded-pill">
                      Stock: {p.stock}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
