import React from 'react';
import { render, cleanup, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Dashboard from './Dashboard';
import reporteService from '../../services/reporteService';
import boletaService from '../../services/boletaService';
import productoService from '../../services/productoService';

describe('Panel Admin: Dashboard.jsx', () => {
  beforeEach(() => {
    cleanup();
  });

  afterEach(() => {
    cleanup();
  });

  it('renderiza KPIs de ingresos, stock crítico y tabla de últimas ventas desde los servicios', async () => {
    spyOn(reporteService, 'obtenerResumen').and.returnValue(
      Promise.resolve({
        totalBoletas: 5,
        montoTotalVentas: 68500,
        totalProductos: 12,
        productosCriticos: 4,
        productosEnOferta: 6,
        totalUsuarios: 3,
        inventarioPorCategoria: [],
      })
    );

    spyOn(boletaService, 'listarTodas').and.returnValue(
      Promise.resolve([
        {
          id: 1,
          numeroBoleta: 'BOL-0001-HF01',
          fecha: '2026-11-25T12:00:00',
          usuarioNombre: 'Pedro Cliente',
          usuarioCorreo: 'pedro@gmail.com',
          total: 10980,
          estado: 'ENTREGADA',
        },
      ])
    );

    spyOn(productoService, 'listarCriticos').and.returnValue(
      Promise.resolve([
        {
          id: 5,
          codigo: 'PET005',
          nombre: 'Plato Acero Doble',
          stock: 4,
          stockCritico: 5,
        },
      ])
    );

    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText('$68.500')).toBeTruthy();
      expect(screen.getByText('BOL-0001-HF01')).toBeTruthy();
      expect(screen.getByText('Plato Acero Doble')).toBeTruthy();
    });
  });
});
