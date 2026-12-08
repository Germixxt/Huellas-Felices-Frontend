import api, { STORAGE_KEYS, limpiarSesionStorage } from './api';

describe('Servicios HTTP y JWT: api.js', () => {
  beforeEach(() => {
    window.__KARMA_TEST__ = true;
    localStorage.clear();
  });

  it('debe tener configurada la URL base apuntando a /api/v1', () => {
    expect(api.defaults.baseURL).toContain('/api/v1');
  });

  it('el interceptor de petición debe adjuntar Authorization: Bearer <accessToken> desde localStorage', async () => {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, 'jwt-token-prueba-123');
    const handler = api.interceptors.request.handlers[0].fulfilled;
    const configResult = await handler({ headers: {} });
    expect(configResult.headers.Authorization).toBe('Bearer jwt-token-prueba-123');
  });

  it('el interceptor de petición no debe adjuntar Authorization si no hay token en localStorage', async () => {
    const handler = api.interceptors.request.handlers[0].fulfilled;
    const configResult = await handler({ headers: {} });
    expect(configResult.headers.Authorization).toBeUndefined();
  });

  it('limpiarSesionStorage debe eliminar access_token, refresh_token y user de localStorage', () => {
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, 'a');
    localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, 'r');
    localStorage.setItem(STORAGE_KEYS.USER, '{"id":1}');

    limpiarSesionStorage();

    expect(localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)).toBeNull();
    expect(localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN)).toBeNull();
    expect(localStorage.getItem(STORAGE_KEYS.USER)).toBeNull();
  });
});
