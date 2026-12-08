export function ModalConfirmacion({
  abierto,
  titulo = 'Confirmar acción',
  mensaje = '¿Estás seguro de que deseas continuar?',
  textoConfirmar = 'Confirmar',
  textoCancelar = 'Cancelar',
  variante = 'danger',
  onConfirmar,
  onCancelar,
}) {
  if (!abierto) return null;

  return (
    <>
      <div className="modal-fondo" onClick={onCancelar} />
      <div className="modal-producto" role="dialog" aria-modal="true" aria-labelledby="modal-confirm-title">
        <h4 id="modal-confirm-title" className="fw-bold mb-2" style={{ color: '#ff6b9d' }}>
          {titulo}
        </h4>
        <p className="text-secondary mb-4">{mensaje}</p>
        <div className="d-flex justify-content-end gap-2">
          <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>
            {textoCancelar}
          </button>
          <button
            type="button"
            className={`btn btn-${variante}`}
            onClick={onConfirmar}
          >
            {textoConfirmar}
          </button>
        </div>
      </div>
    </>
  );
}

export default ModalConfirmacion;
