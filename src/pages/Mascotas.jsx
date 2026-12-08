import { useCart } from '../context/CartContext';

function Mascotas() {
  const { addToCart } = useCart();

  const mascotas = [
    {
      id: 101,
      nombre: 'Luna',
      especie: 'Perro',
      edad: '1 año',
      raza: 'Mestiza',
      descripcion: 'Juguetona, sociable y llena de energía. Ideal para familias activas.',
      tarifa: 15000,
      imagen: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 102,
      nombre: 'Milo',
      especie: 'Gato',
      edad: '6 meses',
      raza: 'Europeo Común',
      descripcion: 'Cariñoso, curioso y muy ronroneador. Adora dormir en lugares templados.',
      tarifa: 12000,
      imagen: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 103,
      nombre: 'Rocky',
      especie: 'Perro',
      edad: '2 años',
      raza: 'Quiltro Noble',
      descripcion: 'Tranquilo, leal y excelente compañero de paseos relajados.',
      tarifa: 15000,
      imagen: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 104,
      nombre: 'Bella',
      especie: 'Gato',
      edad: '1 año y medio',
      raza: 'Siamés Mix',
      descripcion: 'Elegante, afectuosa y le encanta la compañía humana.',
      tarifa: 14000,
      imagen: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 105,
      nombre: 'Coco',
      especie: 'Perro',
      edad: '8 meses',
      raza: 'Cachorrón Mestizo',
      descripcion: 'Muy despierto y dócil. Listo para aprender trucos y dar cariño.',
      tarifa: 16000,
      imagen: 'https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 106,
      nombre: 'Simba',
      especie: 'Gato',
      edad: '2 años',
      raza: 'Atigrado Naranja',
      descripcion: 'Divertido y explorador. Se lleva muy bien con otros gatos.',
      tarifa: 12000,
      imagen: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=400&q=80',
    },
  ];

  const handleAdoptar = (m) => {
    addToCart({
      id: m.id,
      nombre: `Adopción: ${m.nombre} (${m.especie})`,
      precio: m.tarifa,
      imagen: m.imagen,
    });
    alert(`¡Solicitud de adopción de ${m.nombre} agregada al carrito! 🐾`);
  };

  return (
    <main>
      <section>
        <h1 className="text-center mb-2">🐾 Mascotas Disponibles para Adopción</h1>
        <p className="text-center text-muted mb-4">
          Conoce a nuestros pequeños rescatados que esperan un hogar lleno de amor.
        </p>

        <div className="row g-4">
          {mascotas.map((m) => (
            <div key={m.id} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0" style={{ borderRadius: '10px', overflow: 'hidden' }}>
                <img
                  src={m.imagen}
                  alt={m.nombre}
                  className="card-img-top"
                  style={{ height: '200px', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h3 className="h5 mb-0 fw-bold" style={{ color: '#ff6b9d' }}>{m.nombre}</h3>
                    <span className="badge bg-secondary">{m.edad}</span>
                  </div>
                  <p className="small text-muted mb-1"><strong>Raza:</strong> {m.raza}</p>
                  <p className="small text-muted mb-3 flex-grow-1">{m.descripcion}</p>
                  <div className="d-flex justify-content-between align-items-center pt-2 border-top">
                    <span className="fw-bold" style={{ color: '#ff6b9d' }}>
                      Tarifa: ${m.tarifa.toLocaleString('es-CL')}
                    </span>
                    <button
                      className="btn btn-sm btn-primary-hf"
                      style={{ backgroundColor: '#ff6b9d', color: 'white', borderRadius: '5px' }}
                      onClick={() => handleAdoptar(m)}
                    >
                      ❤️ Adoptar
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

export default Mascotas;
