import { Link } from 'react-router-dom';

function Servicios() {
  const servicios = [
    {
      titulo: '📱 Consulta de Mascotas Disponibles',
      descripcion: 'Navega por nuestro catálogo completo de mascotas en adopción. Cada perfil incluye fotos, descripción y características especiales.',
      imagen: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=500&q=80',
      ruta: '/mascotas',
      btnTexto: 'Ver Mascotas',
    },
    {
      titulo: '🏥 Información de Salud',
      descripcion: 'Brindamos información veterinaria sobre cuidados esenciales, calendario de vacunas y recomendaciones nutricionales.',
      imagen: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=500&q=80',
      ruta: '/salud',
      btnTexto: 'Consejos de Salud',
    },
    {
      titulo: '🤝 Asesoría en Adopción',
      descripcion: 'Nuestro equipo de especialistas te orienta para encontrar la mascota ideal según tu hogar, rutina y estilo de vida.',
      imagen: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=500&q=80',
      ruta: '/asesoria',
      btnTexto: 'Solicitar Asesoría',
    },
    {
      titulo: '📦 Entrega a Domicilio',
      descripcion: 'Despacho rápido y seguro de accesorios, alimentos y suministros para mascotas directamente en la puerta de tu hogar.',
      imagen: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=500&q=80',
      ruta: '/entrega',
      btnTexto: 'Zonas y Tarifas',
    },
  ];

  return (
    <main>
      <section>
        <h1 className="text-center mb-4">Nuestros Servicios</h1>
        <p className="text-center text-muted mb-5">
          En Huellas Felices te acompañamos en cada etapa de la adopción y el cuidado integral de tu mascota.
        </p>

        <div className="row g-4">
          {servicios.map((s, idx) => (
            <div key={idx} className="col-12 col-md-6">
              <div className="card h-100 shadow-sm border-0" style={{ borderRadius: '10px', overflow: 'hidden' }}>
                <img
                  src={s.imagen}
                  alt={s.titulo}
                  className="card-img-top"
                  style={{ height: '180px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h4 className="fs-5 fw-bold" style={{ color: '#ff6b9d' }}>{s.titulo}</h4>
                  <p className="card-text text-muted flex-grow-1" style={{ fontSize: '0.95rem' }}>{s.descripcion}</p>
                  <Link
                    to={s.ruta}
                    className="btn btn-primary-hf text-center text-decoration-none mt-3"
                    style={{ backgroundColor: '#ff6b9d', color: 'white', borderRadius: '5px' }}
                  >
                    {s.btnTexto} →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Servicios;
