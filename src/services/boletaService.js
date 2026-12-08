import api from './api';

export const boletaService = {
  async crearCompra(payload) {
    const { data } = await api.post('/boletas', payload);
    return data;
  },

  async listarMisBoletas() {
    const { data } = await api.get('/boletas/mias');
    return data;
  },

  async listarTodas() {
    const { data } = await api.get('/boletas');
    return data;
  },

  async obtenerPorId(id) {
    const { data } = await api.get(`/boletas/${id}`);
    return data;
  },

  async cambiarEstado(id, estado) {
    const { data } = await api.patch(`/boletas/${id}/estado`, { estado });
    return data;
  },
};

export default boletaService;
