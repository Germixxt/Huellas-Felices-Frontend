import api from './api';

export const categoriaService = {
  async listarTodas() {
    const { data } = await api.get('/categorias');
    return data;
  },

  async obtenerPorId(id) {
    const { data } = await api.get(`/categorias/${id}`);
    return data;
  },

  async crear(payload) {
    const { data } = await api.post('/categorias', payload);
    return data;
  },

  async actualizar(id, payload) {
    const { data } = await api.put(`/categorias/${id}`, payload);
    return data;
  },

  async eliminar(id) {
    await api.delete(`/categorias/${id}`);
    return true;
  },
};

export default categoriaService;
