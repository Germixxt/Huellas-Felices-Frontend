import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import authServiceDefault from '../services/authService';
import { puedeAccederPanelAdmin, esAdmin } from '../auth/permisos';

const AuthContext = createContext(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe utilizarse dentro de un AuthProvider');
  }
  return ctx;
}

export function AuthProvider({ children, service = authServiceDefault }) {
  const [usuario, setUsuario] = useState(() => service.obtenerUsuarioActual());
  const [cargandoAuth, setCargandoAuth] = useState(() => {
    if (typeof window !== 'undefined' && window.__KARMA_TEST__) {
      return false;
    }
    const token = typeof service.obtenerAccessToken === 'function' ? service.obtenerAccessToken() : null;
    const userLocal = typeof service.obtenerUsuarioActual === 'function' ? service.obtenerUsuarioActual() : null;
    return Boolean(token && !userLocal);
  });

  useEffect(() => {
    const manejarExpiracion = () => {
      setUsuario(null);
      setCargandoAuth(false);
    };
    window.addEventListener('hf:sesion-expirada', manejarExpiracion);
    return () => window.removeEventListener('hf:sesion-expirada', manejarExpiracion);
  }, []);

  // Validación automática de sesión al iniciar o recargar (F5) llamando a GET /api/v1/auth/me
  useEffect(() => {
    if (typeof window !== 'undefined' && window.__KARMA_TEST__) {
      return;
    }
    const token = typeof service.obtenerAccessToken === 'function' ? service.obtenerAccessToken() : null;
    const fnMe = service.me || service.obtenerPerfil;
    if (!token || typeof fnMe !== 'function') {
      setCargandoAuth(false);
      return;
    }

    let activo = true;
    setCargandoAuth(true);

    fnMe
      .call(service)
      .then((userRemoto) => {
        if (activo && userRemoto) {
          setUsuario(userRemoto);
        }
      })
      .catch(() => {
        if (activo) {
          if (typeof service.logout === 'function') {
            service.logout();
          }
          setUsuario(null);
        }
      })
      .finally(() => {
        if (activo) {
          setCargandoAuth(false);
        }
      });

    return () => {
      activo = false;
    };
  }, [service]);

  const login = useCallback(async (correo, password) => {
    setCargandoAuth(true);
    try {
      const data = await service.login(correo, password);
      setUsuario(data.usuario);
      return data;
    } finally {
      setCargandoAuth(false);
    }
  }, [service]);

  const registro = useCallback(async (payload) => {
    setCargandoAuth(true);
    try {
      const data = await service.registro(payload);
      setUsuario(data.usuario);
      return data;
    } finally {
      setCargandoAuth(false);
    }
  }, [service]);

  const logout = useCallback(() => {
    service.logout();
    setUsuario(null);
  }, [service]);

  const refrescarPerfil = useCallback(async () => {
    const fn = service.me || service.obtenerPerfil;
    const actualizado = await fn.call(service);
    setUsuario(actualizado);
    return actualizado;
  }, [service]);

  const actualizarPerfil = useCallback(async (payload) => {
    const actualizado = await service.actualizarPerfil(payload);
    setUsuario(actualizado);
    return actualizado;
  }, [service]);

  const value = useMemo(
    () => ({
      usuario,
      rol: usuario?.rol || null,
      autenticado: Boolean(usuario),
      esAdmin: esAdmin(usuario),
      puedeAccederAdmin: puedeAccederPanelAdmin(usuario),
      cargandoAuth,
      login,
      registro,
      logout,
      refrescarPerfil,
      actualizarPerfil,
    }),
    [usuario, cargandoAuth, login, registro, logout, refrescarPerfil, actualizarPerfil]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthContext;
