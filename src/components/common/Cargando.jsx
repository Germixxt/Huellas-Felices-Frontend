export function Cargando({ texto = 'Cargando información...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 my-3" role="status">
      <div
        className="spinner-border mb-3"
        style={{ color: '#ff6b9d', width: '2.8rem', height: '2.8rem' }}
        aria-hidden="true"
      />
      <p className="text-muted fw-semibold mb-0">🐾 {texto}</p>
    </div>
  );
}

export default Cargando;
