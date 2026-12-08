import { useState } from 'react';
import { useCarga, extraerMensajeError } from '../../hooks/useCarga';
import boletaService from '../../services/boletaService';
import { formatearPrecio, formatearFecha } from '../../utils/validaciones';
import EstadoBoleta from '../../components/common/EstadoBoleta';
import DetalleOrden from '../../components/store/DetalleOrden';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';
import Aviso from '../../components/common/Aviso';

const ESTADOS_POSIBLES = ['PENDIENTE', 'PAGADA', 'ENVIADA', 'ENTREGADA', 'ANULADA'];

export function Ordenes() {
  const {
    datos: boletas,
    cargando,
    error,
    recargar,
  } = useCarga(() => boletaService.listarTodas(), [], { valorInicial: [] });

  const [boletaSeleccionada, setBoletaSeleccionada] = useState(null);
  const [aviso, setAviso] = useState(null);

  const handleCambiarEstado = async (boletaId, nuevoEstado) => {
    try {
      const actualizada = await boletaService.cambiarEstado(boletaId, nuevoEstado);
      setAviso({
        tipo: 'exito',
        mensaje: `Boleta ${actualizada.numeroBoleta} actualizada a estado ${actualizada.estado}.`,
      });
      if (boletaSeleccionada && boletaSeleccionada.id === boletaId) {
        setBoletaSeleccionada(actualizada);
      }
      recargar();
    } catch (err) {
      setAviso({ tipo: 'error', mensaje: extraerMensajeError(err) });
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h3 className="h4 fw-bold mb-1">🧾 Gestión de Órdenes y Boletas</h3>
          <p className="text-muted small mb-0">
            Revisa el detalle de cada venta y actualiza su estado de despacho. (Anular una boleta repone el stock automáticamente).
          </p>
        </div>
        <button type="button" className="btn btn-sm btn-outline-secondary" onClick={recargar}>
          🔄 Actualizar
        </button>
      </div>

      {aviso && (
        <Aviso
          tipo={aviso.tipo}
          mensaje={aviso.mensaje}
          onCerrar={() => setAviso(null)}
        />
      )}

      <MensajeError mensaje={error} onReintentar={recargar} />

      {boletaSeleccionada && (
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h5 className="fw-bold mb-0">🔍 Detalle de la Orden {boletaSeleccionada.numeroBoleta}</h5>
            <button
              type="button"
              className="btn btn-sm btn-outline-dark"
              onClick={() => setBoletaSeleccionada(null)}
            >
              Cerrar detalle ✕
            </button>
          </div>
          <DetalleOrden boleta={boletaSeleccionada} />
        </div>
      )}

      {cargando ? (
        <Cargando texto="Cargando órdenes..." />
      ) : (
        <div className="card border-0 shadow-sm p-3 bg-white" style={{ borderRadius: '12px' }}>
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead style={{ backgroundColor: '#ff6b9d', color: 'white' }}>
                <tr>
                  <th>Nº Boleta</th>
                  <th>Fecha</th>
                  <th>Cliente</th>
                  <th>Método Pago</th>
                  <th className="text-end">Total</th>
                  <th className="text-center">Estado Actual</th>
                  <th className="text-center">Cambiar Estado</th>
                  <th className="text-center">Detalle</th>
                </tr>
              </thead>
              <tbody>
                {(boletas || []).map((b) => (
                  <tr key={b.id}>
                    <td>
                      <span className="badge bg-dark">{b.numeroBoleta}</span>
                    </td>
                    <td className="small text-muted">{formatearFecha(b.fecha)}</td>
                    <td>
                      <strong>{b.usuarioNombre}</strong>
                      <small className="d-block text-muted">{b.usuarioCorreo}</small>
                    </td>
                    <td className="small">{b.metodoPago}</td>
                    <td className="text-end fw-bold" style={{ color: '#ff6b9d' }}>
                      {formatearPrecio(b.total)}
                    </td>
                    <td className="text-center">
                      <EstadoBoleta estado={b.estado} />
                    </td>
                    <td className="text-center" style={{ minWidth: '150px' }}>
                      <select
                        className="form-select form-select-sm m-0"
                        value={b.estado}
                        onChange={(e) => handleCambiarEstado(b.id, e.target.value)}
                        aria-label={`Cambiar estado de ${b.numeroBoleta}`}
                      >
                        {ESTADOS_POSIBLES.map((est) => (
                          <option key={est} value={est}>
                            {est}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="text-center">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        onClick={() => setBoletaSeleccionada(b)}
                      >
                        👁️ Ver
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Ordenes;
