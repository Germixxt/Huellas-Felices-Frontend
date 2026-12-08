import { NavLink, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Header from '../layout/Header';
import Footer from '../layout/Footer';

export function AdminLayout({ children }) {
  const { usuario, esAdmin } = useAuth();

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <div className="container-fluid flex-grow-1 my-4 px-3 px-lg-4" style={{ maxWidth: '1320px' }}>
        <div className="card border-0 shadow-sm mb-4 p-3 bg-white" style={{ borderRadius: '12px' }}>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-2">
            <div>
              <h2 className="h4 fw-bold mb-1" style={{ color: '#ff6b9d' }}>
                🐾 Panel de Administración — Huellas Felices
              </h2>
              <p className="text-muted small mb-0">
                Sesión activa: <strong>{usuario?.nombre} {usuario?.apellido}</strong> ({usuario?.correo}) — Rol:{' '}
                <span className="badge bg-dark">{usuario?.rol}</span>
              </p>
            </div>
            <Link to="/productos" className="btn btn-sm btn-outline-secondary">
              🛍️ Ir al Catálogo Público
            </Link>
          </div>

          <div className="d-flex flex-wrap gap-2 mt-3 pt-3 border-top">
            {esAdmin && (
              <NavLink
                to="/admin"
                end
                className={({ isActive }) =>
                  `btn btn-sm fw-semibold ${isActive ? 'text-white' : 'btn-outline-secondary'}`
                }
                style={({ isActive }) => (isActive ? { backgroundColor: '#ff6b9d', borderColor: '#ff6b9d' } : {})}
              >
                📊 Dashboard
              </NavLink>
            )}

            <NavLink
              to="/admin/productos"
              className={({ isActive }) =>
                `btn btn-sm fw-semibold ${isActive ? 'text-white' : 'btn-outline-secondary'}`
              }
              style={({ isActive }) => (isActive ? { backgroundColor: '#ff6b9d', borderColor: '#ff6b9d' } : {})}
            >
              📦 Productos
            </NavLink>

            {esAdmin && (
              <NavLink
                to="/admin/categorias"
                className={({ isActive }) =>
                  `btn btn-sm fw-semibold ${isActive ? 'text-white' : 'btn-outline-secondary'}`
                }
                style={({ isActive }) => (isActive ? { backgroundColor: '#ff6b9d', borderColor: '#ff6b9d' } : {})}
              >
                🏷️ Categorías
              </NavLink>
            )}

            <NavLink
              to="/admin/ordenes"
              className={({ isActive }) =>
                `btn btn-sm fw-semibold ${isActive ? 'text-white' : 'btn-outline-secondary'}`
              }
              style={({ isActive }) => (isActive ? { backgroundColor: '#ff6b9d', borderColor: '#ff6b9d' } : {})}
            >
              🧾 Órdenes
            </NavLink>

            {esAdmin && (
              <>
                <NavLink
                  to="/admin/reportes"
                  className={({ isActive }) =>
                    `btn btn-sm fw-semibold ${isActive ? 'text-white' : 'btn-outline-secondary'}`
                  }
                  style={({ isActive }) => (isActive ? { backgroundColor: '#ff6b9d', borderColor: '#ff6b9d' } : {})}
                >
                  📈 Reportes
                </NavLink>
                <NavLink
                  to="/admin/usuarios"
                  className={({ isActive }) =>
                    `btn btn-sm fw-semibold ${isActive ? 'text-white' : 'btn-outline-secondary'}`
                  }
                  style={({ isActive }) => (isActive ? { backgroundColor: '#ff6b9d', borderColor: '#ff6b9d' } : {})}
                >
                  👥 Usuarios y Roles
                </NavLink>
                <NavLink
                  to="/admin/perfil"
                  className={({ isActive }) =>
                    `btn btn-sm fw-semibold ${isActive ? 'text-white' : 'btn-outline-secondary'}`
                  }
                  style={({ isActive }) => (isActive ? { backgroundColor: '#ff6b9d', borderColor: '#ff6b9d' } : {})}
                >
                  👤 Mi Perfil
                </NavLink>
              </>
            )}
          </div>
        </div>

        <div>{children || <Outlet />}</div>
      </div>

      <Footer />
    </div>
  );
}

export default AdminLayout;
