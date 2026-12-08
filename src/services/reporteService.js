import api from './api';

export const reporteService = {
  async obtenerResumen() {
    const { data } = await api.get('/reportes');
    return data;
  },

  async obtenerInventarioPorCategoria() {
    const { data } = await api.get('/reportes/inventario-categorias');
    return data;
  },
};

export default reporteService;
