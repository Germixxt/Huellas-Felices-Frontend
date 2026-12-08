import { Link } from 'react-router-dom';

export function Blogs() {
  const articulos = [
    {
      id: 1,
      categoria: 'Salud y Nutrición',
      titulo: '¿Por qué elegir platos de acero inoxidable frente al plástico?',
      fecha: '15 de Noviembre, 2026',
      resumen:
        'Los comederos de plástico acumulan micro-rayaduras donde proliferan bacterias que causan acné felino y dermatitis canina. Descubre las ventajas higiénicas del acero quirúrgico.',
      imagen: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=500&q=80',
      enlace: '/productos?categoriaId=5',
    },
    {
      id: 2,
      categoria: 'Descanso y Bienestar',
      titulo: 'Cómo elegir la cama ideal según la edad y tamaño de tu perro',
      fecha: '10 de Noviembre, 2026',
      resumen:
        'Un perro duerme entre 12 y 14 horas al día. Aprende a identificar cuándo tu mascota necesita una cama acolchada circular o un colchón ortopédico Memory Foam.',
      imagen: 'https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?w=500&q=80',
      enlace: '/productos?categoriaId=3',
    },
    {
      id: 3,
      categoria: 'Seguridad y Paseo',
      titulo: 'La importancia de la placa de identificación en cada paseo',
      fecha: '02 de Noviembre, 2026',
      resumen:
        'Incluso las mascotas más tranquilas pueden asustarse ante ruidos fuertes. Una placa de acero grabada o con código QR multiplica por 5 las probabilidades de regreso inmediato a casa.',
      imagen: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=500&q=80',
      enlace: '/productos?categoriaId=2',
    },
  ];

  return (
    <main style={{ maxWidth: '1140px', margin: '30px auto' }}>
      <div className="text-center mb-4">
        <h1 className="fw-bold mb-1" style={{ color: '#ff6b9d' }}>
          📰 Blog & Consejos Huellas Felices
        </h1>
        <p className="text-muted">
          Artículos escritos por nuestros especialistas en etología, salud veterinaria y cuidado responsable.
        </p>
      </div>

      <div className="row g-4">
        {articulos.map((art) => (
          <div key={art.id} className="col-12 col-md-4">
            <article className="card h-100 border-0 shadow-sm" style={{ borderRadius: '12px', overflow: 'hidden' }}>
              <img
                src={art.imagen}
                alt={art.titulo}
                className="card-img-top"
                style={{ height: '190px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="badge" style={{ backgroundColor: '#ff6b9d' }}>
                    {art.categoria}
                  </span>
                  <small className="text-muted">{art.fecha}</small>
                </div>
                <h4 className="h5 fw-bold mb-2">{art.titulo}</h4>
                <p className="text-secondary small flex-grow-1">{art.resumen}</p>
                <Link
                  to={art.enlace}
                  className="btn btn-sm btn-outline-dark mt-2 align-self-start"
                >
                  Ver productos recomendados →
                </Link>
              </div>
            </article>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Blogs;
