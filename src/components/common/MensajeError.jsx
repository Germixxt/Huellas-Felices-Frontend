export function MensajeError({ mensaje, onReintentar }) {
  if (!mensaje) return null;

  return (
    <div
      className="alert alert-danger d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 my-3 shadow-sm"
      role="alert"
    >
      <div>
        <strong>⚠️ Ocurrió un problema:</strong> <span>{mensaje}</span>
      </div>
      {onReintentar && (
        <button
          type="button"
          className="btn btn-sm btn-outline-danger fw-semibold"
          onClick={onReintentar}
        >
          🔄 Reintentar
        </button>
      )}
    </div>
  );
}

export default MensajeError;
