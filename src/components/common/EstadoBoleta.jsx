export function EstadoBoleta({ estado }) {
  const config = {
    PENDIENTE: { clase: 'bg-warning text-dark', icono: '⏳', texto: 'Pendiente' },
    PAGADA: { clase: 'bg-success text-white', icono: '✅', texto: 'Pagada' },
    ENVIADA: { clase: 'bg-info text-dark', icono: '🚚', texto: 'Enviada' },
    ENTREGADA: { clase: 'bg-primary text-white', icono: '📦', texto: 'Entregada' },
    ANULADA: { clase: 'bg-danger text-white', icono: '❌', texto: 'Anulada' },
  };

  const actual = config[estado] || { clase: 'bg-secondary text-white', icono: '📄', texto: estado || 'Desconocido' };

  return (
    <span className={`badge rounded-pill px-3 py-2 ${actual.clase}`}>
      {actual.icono} {actual.texto}
    </span>
  );
}

export default EstadoBoleta;
