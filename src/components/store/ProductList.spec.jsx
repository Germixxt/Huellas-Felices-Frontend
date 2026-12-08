import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { CartProvider } from '../../context/CartContext';
import ProductList from './ProductList';

describe('Componente: ProductList.jsx', () => {
  const productosDemo = [
    {
      id: 1,
      codigo: 'PET001',
      nombre: 'Collar Rojo Huellas',
      descripcion: 'Collar ajustable para perro',
      precio: 5000,
      precioOferta: 3990,
      precioFinal: 3990,
      enOferta: true,
      stock: 10,
      categoriaNombre: 'Collares y Correas',
      imagenUrl: '/img/collar.png',
    },
    {
      id: 2,
      codigo: 'PET003',
      nombre: 'Cama Suave Premium',
      descripcion: 'Cama acolchada',
      precio: 15000,
      precioFinal: 15000,
      enOferta: false,
      stock: 4,
      critico: true,
      categoriaNombre: 'Camas y Descanso',
      imagenUrl: '/img/cama.png',
    },
  ];

  it('muestra mensaje vacío cuando no hay productos', () => {
    render(<ProductList productos={[]} mensajeVacio="Sin resultados" />);
    expect(screen.getByText('Sin resultados')).toBeTruthy();
  });

  it('renderiza todas las tarjetas de productos con sus nombres y precios formateados', () => {
    render(
      <MemoryRouter>
        <CartProvider>
          <ProductList productos={productosDemo} />
        </CartProvider>
      </MemoryRouter>
    );

    expect(screen.getByText('Collar Rojo Huellas')).toBeTruthy();
    expect(screen.getByText('Cama Suave Premium')).toBeTruthy();
    expect(screen.getByText('$3.990')).toBeTruthy();
    expect(screen.getByText('$15.000')).toBeTruthy();
  });
});
