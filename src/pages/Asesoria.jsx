import { useCart } from '../context/CartContext';

function Asesoria() {
  const { addToCart } = useCart();

  const profesionales = [
    {
      id: 201,
      nombre: 'Dra. Marcela Silva',
      especialidad: 'Médica Veterinaria y Etóloga',
      estrellas: '⭐⭐⭐⭐⭐ (5.0)',
      descripcion: 'Especialista en adaptación de cachorros y manejo de fobias o miedos en perros adoptados.',
      precio: 25000,
      imagen: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 202,
      nombre: 'Dr. Carlos Tapia',
      especialidad: 'Educador Canino Positivo',
      estrellas: '⭐⭐⭐⭐½ (4.8)',
      descripcion: 'Enfocado en socialización temprana, paseos sin tirones y convivencia pacífica familiar.',
      precio: 18000,
      imagen: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80',
    },
    {
      id: 203,
      nombre: 'Lic. Valentina Muñoz',
      especialidad: 'Comportamiento Felino',
      estrellas: '⭐⭐⭐⭐⭐ (4.9)',
      descripcion: 'Resolución de problemas de arenero, enriquecimiento ambiental e integración felina.',
      precio: 20000,
      imagen: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      id: 204,
      nombre: 'Prof. Andrés Morales',
      especialidad: 'Consejero de Bienestar y Hábitat',
      estrellas: '⭐⭐⭐⭐½ (4.7)',
      descripcion: 'Evaluación del espacio habitacional previo a la adopción y recomendaciones de seguridad.',
      precio: 15000,
      imagen: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80',
    },
  ];

  const handleContratar = (p) => {
    addToCart({
      id: p.id,
      nombre: `Sesión: ${p.nombre}`,
      precio: p.precio,
      imagen: p.imagen,
    });
    alert(`¡Asesoría con ${p.nombre} agregada al carrito!`);
  };

  return (
    <main>
      <section>
        <h1 className="text-center mb-2">🤝 Asesoría Profesional en Adopción</h1>
        <p className="text-center text-muted mb-4">
          Sesiones personalizadas de 60 minutos vía videollamada o presencial con especialistas certificados.
        </p>

        <div className="row g-4">
          {profesionales.map((p) => (
            <div key={p.id} className="col-12 col-md-6 col-lg-3">
              <div className="card h-100 shadow-sm border-0 text-center" style={{ borderRadius: '10px', overflow: 'hidden' }}>
                <img
                  src={p.imagen}
                  alt={p.nombre}
                  className="card-img-top mx-auto mt-3 rounded-circle"
                  style={{ width: '110px', height: '110px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <h4 className="fs-6 fw-bold mb-1" style={{ color: '#ff6b9d' }}>{p.nombre}</h4>
                  <small className="text-primary fw-semibold mb-1">{p.especialidad}</small>
                  <small className="text-warning mb-2">{p.estrellas}</small>
                  <p className="card-text text-muted small flex-grow-1">{p.descripcion}</p>
                  <div className="pt-2 border-top mt-2">
                    <p className="fw-bold mb-2" style={{ color: '#ff6b9d' }}>
                      ${p.precio.toLocaleString('es-CL')} / sesión
                    </p>
                    <button
                      className="btn btn-sm btn-primary-hf w-100"
                      style={{ backgroundColor: '#ff6b9d', color: 'white', borderRadius: '5px' }}
                      onClick={() => handleContratar(p)}
                    >
                      📅 Contratar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Asesoria;
