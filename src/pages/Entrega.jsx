function Entrega() {
  const zonas = [
    { comuna: 'San Joaquín', horario: 'Lunes a Sábado: 10:00 - 14:00', tiempo: 'Mismo día', costo: 2000 },
    { comuna: 'Providencia', horario: 'Lunes a Viernes: 11:00 - 17:00', tiempo: '24 horas', costo: 2500 },
    { comuna: 'Las Condes', horario: 'Lunes a Viernes: 12:00 - 18:00', tiempo: '24 a 48 horas', costo: 3500 },
    { comuna: 'Ñuñoa', horario: 'Lunes a Sábado: 10:00 - 16:00', tiempo: 'Mismo día', costo: 2500 },
    { comuna: 'Santiago Centro', horario: 'Lunes a Viernes: 09:30 - 15:30', tiempo: '24 horas', costo: 2000 },
  ];

  return (
    <main>
      <section>
        <h1 className="text-center mb-3">📦 Servicio de Entrega a Domicilio</h1>
        <p className="text-center text-muted mb-4">
          Llevamos alimentos, accesorios y medicamentos para tus mascotas con transporte climatizado y seguimiento en tiempo real.
        </p>

        <div className="card shadow-sm border-0 mb-4 p-3" style={{ borderRadius: '10px' }}>
          <h4 className="fs-5 fw-bold mb-3" style={{ color: '#ff6b9d' }}>📍 Cobertura, Horarios y Tarifas</h4>
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col">Comuna</th>
                  <th scope="col">Horario de Despacho</th>
                  <th scope="col">Tiempo Estimado</th>
                  <th scope="col" className="text-end">Costo de Envío</th>
                </tr>
              </thead>
              <tbody>
                {zonas.map((z, idx) => (
                  <tr key={idx}>
                    <td><strong>{z.comuna}</strong></td>
                    <td className="text-muted">{z.horario}</td>
                    <td><span className="badge bg-light text-dark border">{z.tiempo}</span></td>
                    <td className="text-end fw-bold" style={{ color: '#ff6b9d' }}>
                      ${z.costo.toLocaleString('es-CL')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="row g-3">
          <div className="col-12 col-md-4">
            <div className="p-3 border rounded text-center bg-white h-100">
              <div className="fs-2 mb-1">🚚</div>
              <h4 className="fs-6 fw-bold">Envío Gratis</h4>
              <small className="text-muted">En compras superiores a $35.000 dentro de la Región Metropolitana.</small>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="p-3 border rounded text-center bg-white h-100">
              <div className="fs-2 mb-1">🛡️</div>
              <h4 className="fs-6 fw-bold">Embalaje Seguro</h4>
              <small className="text-muted">Protegemos alimentos y productos frágiles en cajas ecológicas selladas.</small>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="p-3 border rounded text-center bg-white h-100">
              <div className="fs-2 mb-1">📲</div>
              <h4 className="fs-6 fw-bold">Aviso por WhatsApp</h4>
              <small className="text-muted">Te notificamos cuando el repartidor esté a menos de 20 minutos de tu domicilio.</small>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Entrega;
