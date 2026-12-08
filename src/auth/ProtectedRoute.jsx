import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { tieneRol } from './permisos';
import Cargando from '../components/common/Cargando';

export function ProtectedRoute({ children, roles = [] }) {
  const { usuario, autenticado, cargandoAuth } = useAuth();
  const location = useLocation();

  if (cargandoAuth) {
    return <Cargando texto="Verificando sesión..." />;
  }

  if (!autenticado || !usuario) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (roles.length > 0 && !tieneRol(usuario, roles)) {
    return (
      <main className="container my-5 text-center">
        <div className="p-4 border rounded bg-white shadow-sm">
          <h2 className="text-danger mb-3">⛔ Acceso Restringido (403)</h2>
          <p className="text-muted">
            Tu cuenta con rol <strong>{usuario.rol}</strong> no tiene permisos para acceder a esta sección.
          </p>
        </div>
      </main>
    );
  }

  return children;
}

export default ProtectedRoute;
