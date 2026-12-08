import api from './api';

export const usuarioService = {
  async listarTodos() {
    const { data } = await api.get('/usuarios');
    return data;
  },

  async obtenerPorId(id) {
    const { data } = await api.get(`/usuarios/${id}`);
    return data;
  },

  async crear(payload) {
    const { data } = await api.post('/usuarios', payload);
    return data;
  },

  async actualizar(id, payload) {
    const { data } = await api.put(`/usuarios/${id}`, payload);
    return data;
  },

  async eliminar(id) {
    await api.delete(`/usuarios/${id}`);
    return true;
  },
};

export default usuarioService;
