import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CartTable from './CartTable';

describe('Componente: CartTable.jsx', () => {
  const itemsDemo = [
    {
      id: 1,
      codigo: 'PET001',
      nombre: 'Collar Rojo Ajustable',
      precio: 3990,
      cantidad: 2,
      stock: 5,
      imagenUrl: '/img/collar.png',
    },
  ];

  it('muestra mensaje cuando el carrito está vacío', () => {
    render(<CartTable items={[]} />);
    expect(screen.getByText(/No hay productos en tu carrito/i)).toBeTruthy();
  });

  it('renderiza filas de productos y dispara eventos de cantidad y eliminación', () => {
    const spyCantidad = jasmine.createSpy('onActualizarCantidad');
    const spyQuitar = jasmine.createSpy('onQuitar');

    render(
      <CartTable
        items={itemsDemo}
        onActualizarCantidad={spyCantidad}
        onQuitar={spyQuitar}
      />
    );

    expect(screen.getByText('Collar Rojo Ajustable')).toBeTruthy();

    fireEvent.click(screen.getByLabelText(/Aumentar cantidad de Collar Rojo Ajustable/i));
    expect(spyCantidad).toHaveBeenCalledWith(1, 3);

    fireEvent.click(screen.getByLabelText(/Eliminar Collar Rojo Ajustable/i));
    expect(spyQuitar).toHaveBeenCalledWith(1);
  });
});
