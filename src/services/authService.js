import api, { STORAGE_KEYS, limpiarSesionStorage } from './api';

export const authService = {
  async login(correo, password) {
    const { data } = await api.post('/auth/login', { correo, password });
    guardarSesion(data);
    return data;
  },

  async registro(payload) {
    const { data } = await api.post('/auth/registro', payload);
    guardarSesion(data);
    return data;
  },

  async refresh(refreshToken) {
    const { data } = await api.post('/auth/refresh', { refreshToken });
    guardarSesion(data);
    return data;
  },

  async me() {
    const { data } = await api.get('/auth/me');
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data));
    return data;
  },

  async obtenerPerfil() {
    const { data } = await api.get('/perfil');
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data));
    return data;
  },

  async actualizarPerfil(payload) {
    const { data } = await api.put('/perfil', payload);
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(data));
    return data;
  },

  logout() {
    limpiarSesionStorage();
  },

  obtenerUsuarioActual() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.USER);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  obtenerAccessToken() {
    return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  },
};

function guardarSesion(authData) {
  if (!authData) return;
  if (authData.accessToken) {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, authData.accessToken);
  }
  if (authData.refreshToken) {
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, authData.refreshToken);
  }
  if (authData.usuario) {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(authData.usuario));
  }
}

export default authService;
