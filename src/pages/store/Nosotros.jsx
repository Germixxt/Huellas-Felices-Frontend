export function Nosotros() {
  const valores = [
    {
      icono: '🐾',
      titulo: 'Bienestar Animal Primero',
      texto: 'Todos nuestros accesorios están fabricados con materiales hipoalergénicos, ergonómicos y libres de tóxicos.',
    },
    {
      icono: '🤝',
      titulo: 'Compromiso con el Rescate',
      texto: 'Un porcentaje de cada compra se destina a financiar esterilizaciones, vacunas y alimento en refugios asociados.',
    },
    {
      icono: '🩺',
      titulo: 'Respaldo Veterinario',
      texto: 'Nuestro catálogo es seleccionado junto a etólogos y médicos veterinarios especialistas en perros y gatos.',
    },
  ];

  return (
    <main style={{ maxWidth: '1050px', margin: '30px auto' }}>
      <h1 className="text-center fw-bold mb-3" style={{ color: '#ff6b9d' }}>
        💛 Nuestra Historia — Huellas Felices
      </h1>
      <p className="lead text-center text-muted mb-4">
        Transformando el amor por las mascotas en bienestar, tecnología y segundas oportunidades.
      </p>

      <div className="row g-4 align-items-center mb-5">
        <div className="col-12 col-md-6">
          <img
            src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=700&q=80"
            alt="Equipo Huellas Felices y mascotas"
            className="img-fluid rounded shadow"
          />
        </div>
        <div className="col-12 col-md-6">
          <h3 className="h4 fw-bold mb-3" style={{ color: '#333' }}>
            De una iniciativa solidaria a la tienda favorita de tus mascotas
          </h3>
          <p className="text-secondary">
            Nacimos en noviembre de 2021 en Santiago de Chile con el sueño de conectar mascotas rescatadas con familias
            responsables. Con el tiempo, nuestra comunidad creció y abrimos nuestra tienda oficial de productos y
            accesorios para financiar rescates y ofrecer artículos seguros a precios justos.
          </p>
          <p className="text-secondary mb-0">
            Hoy contamos con 3 sucursales en San Joaquín, La Florida y Providencia, además de despacho a domicilio en
            toda la Región Metropolitana.
          </p>
        </div>
      </div>

      <div className="row g-4">
        {valores.map((v, i) => (
          <div key={i} className="col-12 col-md-4">
            <div className="card h-100 border-0 shadow-sm p-3 text-center bg-light">
              <div className="fs-1 mb-2">{v.icono}</div>
              <h5 className="fw-bold" style={{ color: '#ff6b9d' }}>{v.titulo}</h5>
              <p className="text-muted small mb-0">{v.texto}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Nosotros;
