import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../../context/AuthContext';
import Login from './Login';

describe('Página: Login.jsx', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renderiza campos de correo, contraseña y botones de cuentas de prueba', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>
    );

    expect(screen.getByLabelText(/Correo Electrónico/i)).toBeTruthy();
    expect(screen.getByLabelText(/Contraseña/i)).toBeTruthy();
    expect(screen.getByText(/Admin \(admin@duoc.cl\)/i)).toBeTruthy();
  });

  it('valida formulario vacío mostrando mensajes de error al usuario', () => {
    render(
      <MemoryRouter>
        <AuthProvider>
          <Login />
        </AuthProvider>
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Ingresar a mi Cuenta/i }));
    expect(screen.getByText(/El correo electrónico es obligatorio/i)).toBeTruthy();
    expect(screen.getByText(/La contraseña es obligatoria/i)).toBeTruthy();
  });
});
