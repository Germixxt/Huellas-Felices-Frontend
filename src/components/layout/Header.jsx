import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { formatearPrecio } from '../../utils/validaciones';

export function Header() {
  const { items, totalItems, total, quitarDelCarrito, vaciarCarrito } = useCart();
  const { usuario, autenticado, puedeAccederAdmin, logout } = useAuth();
  const [showCart, setShowCart] = useState(false);
  const [busquedaRapida, setBusquedaRapida] = useState('');
  const navigate = useNavigate();

  const handleBuscar = (e) => {
    e.preventDefault();
    const q = busquedaRapida.trim();
    navigate(q ? `/productos?q=${encodeURIComponent(q)}` : '/productos');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      <header className="py-3 px-3">
        <div className="container d-flex flex-column flex-md-row align-items-center justify-content-between gap-2">
          <Link to="/" className="text-white text-decoration-none">
            <h1 className="m-0 fs-2 fw-bold">🐾 Huellas Felices 🐾</h1>
          </Link>

          <form onSubmit={handleBuscar} className="d-flex align-items-center gap-2" style={{ minWidth: '280px' }}>
            <input
              type="search"
              className="form-control form-control-sm m-0"
              placeholder="Buscar collares, camas, juguetes..."
              value={busquedaRapida}
              onChange={(e) => setBusquedaRapida(e.target.value)}
              aria-label="Buscar productos"
            />
            <button
              type="submit"
              className="btn btn-sm btn-dark fw-semibold"
              style={{ whiteSpace: 'nowrap' }}
            >
              🔍 Buscar
            </button>
          </form>
        </div>
      </header>

      <nav
        aria-label="Navegación principal"
        className="d-flex flex-wrap justify-content-between align-items-center px-3 py-2"
      >
        <div className="d-flex flex-wrap align-items-center">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'activo' : '')}>
            🏠 Inicio
          </NavLink>
          <NavLink to="/productos" className={({ isActive }) => (isActive ? 'activo' : '')}>
            📦 Productos
          </NavLink>
          <NavLink to="/ofertas" className={({ isActive }) => (isActive ? 'activo' : '')}>
            🔥 Ofertas
          </NavLink>
          <NavLink to="/categorias" className={({ isActive }) => (isActive ? 'activo' : '')}>
            🏷️ Categorías
          </NavLink>
          <NavLink to="/servicios" className={({ isActive }) => (isActive ? 'activo' : '')}>
            🛠️ Servicios
          </NavLink>
          <NavLink to="/nosotros" className={({ isActive }) => (isActive ? 'activo' : '')}>
            💛 Nosotros
          </NavLink>
          <NavLink to="/blogs" className={({ isActive }) => (isActive ? 'activo' : '')}>
            📰 Blogs
          </NavLink>
          <NavLink to="/contacto" className={({ isActive }) => (isActive ? 'activo' : '')}>
            📞 Contacto
          </NavLink>
          {puedeAccederAdmin && (
            <NavLink to="/admin" className={({ isActive }) => (isActive ? 'activo' : '')}>
              👨‍💼 Panel Admin
            </NavLink>
          )}
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2 ms-auto">
          {autenticado && usuario ? (
            <>
              <NavLink to="/mis-compras" className={({ isActive }) => (isActive ? 'activo' : '')}>
                🧾 Mis Compras
              </NavLink>
              <NavLink to="/perfil" className={({ isActive }) => (isActive ? 'activo' : '')}>
                👤 {usuario.nombre} <span className="badge bg-light text-dark ms-1">{usuario.rol}</span>
              </NavLink>
              <button
                type="button"
                onClick={handleLogout}
                className="btn btn-sm btn-outline-light"
              >
                🚪 Salir
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={({ isActive }) => (isActive ? 'activo' : '')}>
                🔑 Iniciar Sesión
              </NavLink>
              <NavLink to="/registro" className={({ isActive }) => (isActive ? 'activo' : '')}>
                📝 Registrarse
              </NavLink>
            </>
          )}

          <button
            type="button"
            onClick={() => setShowCart(true)}
            aria-label="Abrir carrito"
            style={{
              background: 'transparent',
              border: '1px solid white',
              color: 'white',
              padding: '6px 14px',
              borderRadius: '5px',
              cursor: 'pointer',
              position: 'relative',
            }}
          >
            🛒 Carrito
            {totalItems > 0 && (
              <span
                className="badge rounded-pill"
                style={{
                  backgroundColor: '#ff6b9d',
                  position: 'absolute',
                  top: '-8px',
                  right: '-8px',
                  fontSize: '0.75rem',
                }}
              >
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>

      {showCart && (
        <div
          className="offcanvas-backdrop fade show"
          onClick={() => setShowCart(false)}
        />
      )}

      <div
        className={`offcanvas offcanvas-end${showCart ? ' show' : ''}`}
        tabIndex="-1"
        style={{ visibility: showCart ? 'visible' : 'hidden' }}
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title fw-bold">🛒 Tu Carrito ({totalItems})</h5>
          <button type="button" className="btn-close" onClick={() => setShowCart(false)} />
        </div>
        <div className="offcanvas-body d-flex flex-column">
          {items.length === 0 ? (
            <div className="text-center my-auto text-muted">
              <p className="fs-1 mb-2">🐾</p>
              <p>El carrito está vacío</p>
            </div>
          ) : (
            <ul className="list-group flex-grow-1 overflow-auto mb-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="list-group-item d-flex justify-content-between align-items-center"
                >
                  <div>
                    <strong>{item.nombre}</strong>
                    <br />
                    <small className="text-muted">
                      {item.cantidad} x {formatearPrecio(item.precio)}
                    </small>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span className="fw-bold" style={{ color: '#ff6b9d' }}>
                      {formatearPrecio(item.precio * item.cantidad)}
                    </span>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => quitarDelCarrito(item.id)}
                    >
                      ✕
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="border-top pt-3 mt-auto">
            <h5 className="d-flex justify-content-between">
              <span>Total:</span>
              <span style={{ color: '#ff6b9d' }}>{formatearPrecio(total)}</span>
            </h5>
            {items.length > 0 && (
              <div className="d-grid gap-2 mt-3">
                <button
                  type="button"
                  className="btn btn-primary-hf w-100 m-0"
                  onClick={() => {
                    setShowCart(false);
                    navigate('/carrito');
                  }}
                >
                  🛒 Ver Carrito Detallado
                </button>
                <button
                  type="button"
                  className="btn btn-dark w-100"
                  onClick={() => {
                    setShowCart(false);
                    navigate('/checkout');
                  }}
                >
                  💳 Ir a Pagar
                </button>
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm w-100"
                  onClick={vaciarCarrito}
                >
                  Vaciar Carrito
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;
