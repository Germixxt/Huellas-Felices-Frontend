import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import { CartProvider } from '../../context/CartContext';
import { STORAGE_KEYS } from '../../services/api';
import Checkout from './Checkout';

describe('Página: Checkout.jsx', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('muestra aviso de carrito vacío cuando no hay productos', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <CartProvider>
            <Checkout />
          </CartProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Tu carrito está vacío/i)).toBeTruthy();
  });

  it('muestra resumen del pedido y formulario de despacho cuando el usuario está autenticado y tiene productos', () => {
    localStorage.setItem(
      STORAGE_KEYS.USER,
      JSON.stringify({
        id: 3,
        nombre: 'Pedro',
        correo: 'pedro@gmail.com',
        rol: 'CLIENTE',
        direccion: 'Pedro de Valdivia 481',
      })
    );
    localStorage.setItem(
      STORAGE_KEYS.CART,
      JSON.stringify([
        { id: 1, codigo: 'PET001', nombre: 'Collar Rojo', precio: 3990, cantidad: 2, stock: 10 },
      ])
    );

    render(
      <MemoryRouter>
        <AuthProvider>
          <CartProvider>
            <Checkout />
          </CartProvider>
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByText(/Finalizar Compra \(Checkout\)/i)).toBeTruthy();
    expect(screen.getByText('Collar Rojo')).toBeTruthy();
    expect(screen.getAllByText('$7.980').length).toBeGreaterThan(0);
  });
});
