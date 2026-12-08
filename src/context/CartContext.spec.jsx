import React from 'react';
import { render, cleanup, fireEvent } from '@testing-library/react';
import { CartProvider, useCart } from './CartContext';

const PRODUCTO_COLLAR = {
  id: 1,
  codigo: 'PET001',
  nombre: 'Collar Rojo',
  precio: 5000,
  precioFinal: 3990,
  enOferta: true,
  stock: 3,
};

function ComponenteConsumidorCarrito() {
  const { items, totalItems, total, agregarAlCarrito, actualizarCantidad, quitarDelCarrito, vaciarCarrito } = useCart();
  return (
    <div>
      <span data-testid="total-items">{totalItems}</span>
      <span data-testid="total-monto">{total}</span>
      <span data-testid="items-len">{items.length}</span>
      <button type="button" onClick={() => agregarAlCarrito(PRODUCTO_COLLAR, 1)}>
        Agregar Collar
      </button>
      <button type="button" onClick={() => actualizarCantidad(1, 5)}>
        Subir a 5
      </button>
      <button type="button" onClick={() => quitarDelCarrito(1)}>
        Quitar Collar
      </button>
      <button type="button" onClick={vaciarCarrito}>
        Vaciar
      </button>
    </div>
  );
}

describe('Contexto: CartContext.jsx', () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('agrega productos usando precioFinal (oferta) y calcula subtotal/total', () => {
    const view = render(
      <CartProvider>
        <ComponenteConsumidorCarrito />
      </CartProvider>
    );

    fireEvent.click(view.getByText('Agregar Collar'));
    expect(view.getByTestId('total-items').textContent).toBe('1');
    expect(view.getByTestId('total-monto').textContent).toBe('3990');
  });

  it('respeta el stock máximo al actualizar cantidad y permite vaciar el carrito', () => {
    const view = render(
      <CartProvider>
        <ComponenteConsumidorCarrito />
      </CartProvider>
    );

    fireEvent.click(view.getByText('Agregar Collar'));
    fireEvent.click(view.getByText('Subir a 5'));

    expect(view.getByTestId('total-items').textContent).toBe('3');
    expect(view.getByTestId('total-monto').textContent).toBe(String(3990 * 3));

    fireEvent.click(view.getByText('Vaciar'));
    expect(view.getByTestId('total-items').textContent).toBe('0');
  });
});
