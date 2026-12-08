export function Aviso({ tipo = 'info', titulo, mensaje, onCerrar }) {
  if (!mensaje && !titulo) return null;

  const mapaClases = {
    exito: 'alert-success',
    success: 'alert-success',
    error: 'alert-danger',
    danger: 'alert-danger',
    advertencia: 'alert-warning',
    warning: 'alert-warning',
    info: 'alert-info',
  };

  const claseAlerta = mapaClases[tipo] || 'alert-info';

  return (
    <div className={`alert ${claseAlerta} d-flex justify-content-between align-items-center my-3 shadow-sm`} role="alert">
      <div>
        {titulo && <strong className="me-2">{titulo}</strong>}
        <span>{mensaje}</span>
      </div>
      {onCerrar && (
        <button
          type="button"
          className="btn-close"
          aria-label="Cerrar aviso"
          onClick={onCerrar}
        />
      )}
    </div>
  );
}

export default Aviso;
