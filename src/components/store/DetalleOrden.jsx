import { formatearPrecio, formatearFecha } from '../../utils/validaciones';
import EstadoBoleta from '../common/EstadoBoleta';
import ImagenProducto from '../common/ImagenProducto';

export function DetalleOrden({ boleta }) {
  if (!boleta) return null;

  return (
    <div className="card border-0 shadow-sm p-4 mb-3" style={{ borderRadius: '12px' }}>
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center border-bottom pb-3 mb-3 gap-2">
        <div>
          <span className="badge bg-dark me-2">{boleta.numeroBoleta}</span>
          <small className="text-muted">Fecha: {formatearFecha(boleta.fecha)}</small>
          {boleta.usuarioNombre && (
            <div className="small text-secondary mt-1">
              Cliente: <strong>{boleta.usuarioNombre}</strong> ({boleta.usuarioCorreo})
            </div>
          )}
        </div>
        <EstadoBoleta estado={boleta.estado} />
      </div>

      <div className="row g-3 mb-3 small">
        <div className="col-12 col-md-6">
          <strong>📍 Dirección de Envío:</strong>{' '}
          <span className="text-muted">{boleta.direccionEnvio}</span>
        </div>
        <div className="col-12 col-md-6">
          <strong>💳 Método de Pago:</strong>{' '}
          <span className="text-muted">{boleta.metodoPago}</span>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-sm align-middle mb-2">
          <thead className="table-light">
            <tr>
              <th>Producto</th>
              <th className="text-center">Cant.</th>
              <th className="text-end">Precio Unit.</th>
              <th className="text-end">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {(boleta.detalles || []).map((d, idx) => (
              <tr key={d.id || idx}>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <ImagenProducto
                      src={d.productoImagenUrl}
                      alt={d.productoNombre}
                      codigo={d.productoCodigo}
                      style={{ width: '36px', height: '36px' }}
                    />
                    <div>
                      <span className="fw-semibold">{d.productoNombre}</span>
                      {d.productoCodigo && (
                        <small className="text-muted d-block">{d.productoCodigo}</small>
                      )}
                    </div>
                  </div>
                </td>
                <td className="text-center">{d.cantidad}</td>
                <td className="text-end">{formatearPrecio(d.precioUnitario)}</td>
                <td className="text-end fw-semibold">{formatearPrecio(d.subtotal)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex justify-content-end border-top pt-2">
        <h5 className="mb-0 fw-bold">
          Total Boleta:{' '}
          <span style={{ color: '#ff6b9d' }}>{formatearPrecio(boleta.total)}</span>
        </h5>
      </div>
    </div>
  );
}

export default DetalleOrden;
