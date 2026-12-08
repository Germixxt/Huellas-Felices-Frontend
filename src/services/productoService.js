import api from './api';

export const productoService = {
  async listar(categoriaId = null) {
    const params = categoriaId ? { categoriaId } : {};
    const { data } = await api.get('/productos', { params });
    return data;
  },

  async obtenerPorId(id) {
    const { data } = await api.get(`/productos/${id}`);
    return data;
  },

  async listarOfertas() {
    const { data } = await api.get('/productos/ofertas');
    return data;
  },

  async listarCriticos() {
    const { data } = await api.get('/productos/criticos');
    return data;
  },

  async crear(payload) {
    const { data } = await api.post('/productos', payload);
    return data;
  },

  async actualizar(id, payload) {
    const { data } = await api.put(`/productos/${id}`, payload);
    return data;
  },

  async eliminar(id) {
    await api.delete(`/productos/${id}`);
    return true;
  },
};

export default productoService;
