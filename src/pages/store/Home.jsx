import { Link } from 'react-router-dom';
import { useCarga } from '../../hooks/useCarga';
import productoService from '../../services/productoService';
import categoriaService from '../../services/categoriaService';
import ProductList from '../../components/store/ProductList';
import CategoryCard from '../../components/store/CategoryCard';
import Cargando from '../../components/common/Cargando';
import MensajeError from '../../components/common/MensajeError';

export function Home() {
  const {
    datos: productos,
    cargando: cargandoProductos,
    error: errorProductos,
    recargar: recargarProductos,
  } = useCarga(() => productoService.listar(), [], { valorInicial: [] });

  const {
    datos: categorias,
    cargando: cargandoCategorias,
  } = useCarga(() => categoriaService.listarTodas(), [], { valorInicial: [] });

  const productosDestacados = (productos || []).slice(0, 4);
  const productosOferta = (productos || []).filter((p) => p.enOferta).slice(0, 4);

  const sucursales = [
    {
      comuna: 'San Joaquín',
      direccion: 'San Joaquín 567',
      horario: 'Lun - Sáb: 10:00 a 19:00',
      icono: '🏢',
    },
    {
      comuna: 'La Florida',
      direccion: 'Walker Martínez 678',
      horario: 'Lun - Sáb: 09:30 a 18:30',
      icono: '🌳',
    },
    {
      comuna: 'Providencia',
      direccion: 'Pedro de Valdivia 481',
      horario: 'Lun - Vie: 09:00 a 20:00',
      icono: '🏙️',
    },
  ];

  return (
    <main style={{ maxWidth: '1240px', margin: '30px auto' }}>
      {/* Hero Principal */}
      <section
        className="p-4 p-md-5 mb-5 rounded shadow-sm text-white"
        style={{
          background: 'linear-gradient(135deg, #ff6b9d 0%, #e05283 60%, #457b9d 100%)',
        }}
      >
        <div className="row align-items-center g-4">
          <div className="col-12 col-lg-7">
            <span className="badge bg-light text-dark mb-2 px-3 py-2">
              🐾 Tienda Oficial & Adopción Responsable
            </span>
            <h1 className="display-5 fw-bold text-white mb-3">
              Bienvenido a Huellas Felices PetShop
            </h1>
            <p className="lead text-white mb-4" style={{ opacity: 0.95 }}>
              Encuentra collares, camas ortopédicas, placas grabadas, juguetes interactivos y comederos de acero
              inoxidable con despacho a todo Chile. Cada compra apoya a nuestros rescatados.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Link to="/productos" className="btn btn-light btn-lg fw-bold" style={{ color: '#ff6b9d' }}>
                🛍️ Explorar Catálogo
              </Link>
              <Link to="/ofertas" className="btn btn-outline-light btn-lg fw-semibold">
                🔥 Ver Ofertas Especiales
              </Link>
            </div>
          </div>
          <div className="col-12 col-lg-5 text-center">
            <img
              src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500&q=80"
              alt="Mascota feliz en Huellas Felices"
              className="img-fluid rounded shadow-lg"
              style={{ maxHeight: '300px', objectFit: 'cover', border: '4px solid white' }}
            />
          </div>
        </div>
      </section>

      {/* Categorías Destacadas */}
      <section className="mb-5 px-2">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 fw-bold mb-0" style={{ color: '#333' }}>
            🏷️ Categorías para tu Mascota
          </h2>
          <Link to="/categorias" className="text-decoration-none fw-semibold" style={{ color: '#ff6b9d' }}>
            Ver todas →
          </Link>
        </div>

        {cargandoCategorias ? (
          <Cargando texto="Cargando categorías..." />
        ) : (
          <div className="row g-3">
            {(categorias || []).map((cat) => (
              <div key={cat.id} className="col-12 col-sm-6 col-md-4 col-lg">
                <CategoryCard categoria={cat} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Productos en Oferta */}
      <section className="mb-5 px-2">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 fw-bold mb-0" style={{ color: '#333' }}>
            🔥 Ofertas Imperdibles
          </h2>
          <Link to="/ofertas" className="text-decoration-none fw-semibold" style={{ color: '#ff6b9d' }}>
            Ver todas las ofertas →
          </Link>
        </div>

        <MensajeError mensaje={errorProductos} onReintentar={recargarProductos} />
        {cargandoProductos ? (
          <Cargando texto="Cargando ofertas..." />
        ) : (
          <ProductList productos={productosOferta} />
        )}
      </section>

      {/* Productos Destacados */}
      <section className="mb-5 px-2">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="h4 fw-bold mb-0" style={{ color: '#333' }}>
            ⭐ Productos Destacados
          </h2>
          <Link to="/productos" className="text-decoration-none fw-semibold" style={{ color: '#ff6b9d' }}>
            Ver catálogo completo →
          </Link>
        </div>

        {cargandoProductos ? (
          <Cargando texto="Cargando catálogo..." />
        ) : (
          <ProductList productos={productosDestacados} />
        )}
      </section>

      {/* Historia ¿Quiénes Somos? y Sucursales */}
      <section className="container-fluid px-3 pt-4 border-top">
        <h2 className="text-center fw-bold mb-4" style={{ color: '#ff6b9d' }}>
          ¿Quiénes Somos?
        </h2>

        <div className="row align-items-center g-4 my-2">
          <div className="col-12 col-lg-3 text-center">
            <img
              src="https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=500&q=80"
              alt="Perrito rescatado jugando feliz"
              className="img-fluid rounded shadow w-100"
              style={{ objectFit: 'cover', maxHeight: '340px' }}
            />
          </div>

          <div className="col-12 col-lg-6 px-lg-3">
            <p className="text-secondary" style={{ lineHeight: '1.75', fontSize: '1rem' }}>
              Todo comenzó en una fría noche de noviembre de 2021, cuando Felipe, conmovido por la
              realidad de los refugios locales, decidió canalizar su pasión por la ingeniería de software
              para dar vida a <strong>Huellas Felices</strong>: un ecosistema digital amigable que une el
              comercio electrónico de accesorios de primera calidad con el apoyo directo a mascotas rescatadas.
            </p>

            <div
              className="p-3 my-3 rounded"
              style={{ backgroundColor: '#fff0f5', borderLeft: '4px solid #ff6b9d' }}
            >
              <h5 className="fw-bold mb-1" style={{ color: '#ff6b9d' }}>
                🌟 Nuestra Misión y Visión
              </h5>
              <p className="small text-muted mb-0" style={{ lineHeight: '1.6' }}>
                Dignificar la vida animal mediante productos seguros, asesoría veterinaria y procesos
                transparentes de adopción responsable en toda la Región Metropolitana.
              </p>
            </div>
          </div>

          <div className="col-12 col-lg-3 text-center">
            <img
              src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=500&q=80"
              alt="Perro sonriente en Huellas Felices"
              className="img-fluid rounded shadow w-100"
              style={{ objectFit: 'cover', maxHeight: '340px' }}
            />
          </div>
        </div>

        {/* Sucursales */}
        <div className="mt-5 pt-4 border-top">
          <h3 className="text-center fw-bold mb-2" style={{ color: '#333' }}>
            📍 Nuestras Sucursales
          </h3>
          <p className="text-center text-muted mb-4 small">
            Visítanos en nuestros centros de atención presencial para retirar tus compras o conocer a tu nuevo mejor amigo.
          </p>

          <div className="row g-3 justify-content-center">
            {sucursales.map((sucursal, idx) => (
              <div key={idx} className="col-12 col-md-4">
                <div
                  className="card h-100 border-0 shadow-sm text-center p-3"
                  style={{ borderRadius: '12px' }}
                >
                  <div className="fs-1 mb-2">{sucursal.icono}</div>
                  <h4 className="fs-5 fw-bold mb-1" style={{ color: '#ff6b9d' }}>
                    {sucursal.comuna}
                  </h4>
                  <p className="fw-semibold text-dark mb-1">{sucursal.direccion}</p>
                  <span className="badge bg-light text-secondary border mt-1">
                    🕒 {sucursal.horario}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
