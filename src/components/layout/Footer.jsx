import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="mt-5 py-4">
      <div className="container">
        <div className="row g-3 text-center text-md-start align-items-center">
          <div className="col-12 col-md-5">
            <h5 className="fw-bold mb-1" style={{ color: '#ff6b9d' }}>
              🐾 Huellas Felices PetShop
            </h5>
            <p className="small text-light mb-0">
              Tienda de productos, accesorios, salud y adopción responsable para mascotas.
            </p>
          </div>
          <div className="col-12 col-md-4 text-center">
            <div className="d-flex justify-content-center gap-3 small">
              <Link to="/productos" className="text-light text-decoration-none">Catálogo</Link>
              <Link to="/ofertas" className="text-light text-decoration-none">Ofertas</Link>
              <Link to="/servicios" className="text-light text-decoration-none">Servicios</Link>
              <Link to="/contacto" className="text-light text-decoration-none">Contacto</Link>
            </div>
          </div>
          <div className="col-12 col-md-3 text-center text-md-end">
            <small className="text-light">
              &copy; 2026 Huellas Felices. Todos los derechos reservados. 🐾
            </small>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
