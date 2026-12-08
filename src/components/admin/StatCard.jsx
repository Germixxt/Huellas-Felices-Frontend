export function StatCard({ titulo, valor, subtitulo, icono = '📊', color = '#ff6b9d' }) {
  return (
    <div
      className="card h-100 border-0 shadow-sm p-3"
      style={{ borderRadius: '12px', borderLeft: `5px solid ${color}` }}
    >
      <div className="d-flex justify-content-between align-items-center">
        <div>
          <p className="text-muted small fw-semibold text-uppercase mb-1">{titulo}</p>
          <h3 className="fw-bold mb-0" style={{ color }}>
            {valor}
          </h3>
          {subtitulo && <small className="text-secondary">{subtitulo}</small>}
        </div>
        <div className="fs-1">{icono}</div>
      </div>
    </div>
  );
}

export default StatCard;
