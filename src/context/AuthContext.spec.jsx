import React from 'react';
import { render, cleanup, fireEvent, act } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext';
import { STORAGE_KEYS } from '../services/api';

function ComponenteConsumidorAuth() {
  const { usuario, autenticado, rol, esAdmin, login, logout } = useAuth();
  return (
    <div>
      <span data-testid="auth-estado">{autenticado ? 'AUTENTICADO' : 'INVITADO'}</span>
      <span data-testid="auth-correo">{usuario?.correo || 'SIN_CORREO'}</span>
      <span data-testid="auth-rol">{rol || 'SIN_ROL'}</span>
      <span data-testid="auth-admin">{esAdmin ? 'SI_ADMIN' : 'NO_ADMIN'}</span>
      <button
        type="button"
        data-testid="btn-hacer-login"
        onClick={() => {
          login('admin@duoc.cl', 'admin123');
        }}
      >
        Hacer Login
      </button>
      <button
        type="button"
        data-testid="btn-cerrar-sesion"
        onClick={() => logout()}
      >
        Cerrar Sesion
      </button>
    </div>
  );
}

describe('Contexto: AuthContext.jsx', () => {
  beforeEach(() => {
    cleanup();
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('inicia como invitado cuando no hay usuario en localStorage', () => {
    const view = render(
      <AuthProvider>
        <ComponenteConsumidorAuth />
      </AuthProvider>
    );
    expect(view.getByTestId('auth-estado').textContent).toBe('INVITADO');
    expect(view.getByTestId('auth-rol').textContent).toBe('SIN_ROL');
  });

  it('carga usuario autenticado desde localStorage y limpia la sesión al hacer logout', async () => {
    const fakeUser = { id: 1, nombre: 'Felipe', correo: 'admin@duoc.cl', rol: 'ADMIN' };
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(fakeUser));
    localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, 'acc-token-123');

    const view = render(
      <AuthProvider>
        <ComponenteConsumidorAuth />
      </AuthProvider>
    );

    expect(view.getByTestId('auth-estado').textContent).toBe('AUTENTICADO');
    expect(view.getByTestId('auth-correo').textContent).toBe('admin@duoc.cl');
    expect(view.getByTestId('auth-admin').textContent).toBe('SI_ADMIN');

    await act(async () => {
      fireEvent.click(view.getByTestId('btn-cerrar-sesion'));
    });

    expect(view.getByTestId('auth-estado').textContent).toBe('INVITADO');
    expect(localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN)).toBeNull();
  });

  it('actualiza el estado de sesión tras llamar a login()', async () => {
    const fakeUser = { id: 1, nombre: 'Felipe', correo: 'admin@duoc.cl', rol: 'ADMIN' };
    const mockService = {
      obtenerUsuarioActual: () => null,
      login: jasmine.createSpy('login').and.callFake(async () => ({
        accessToken: 'acc-token-123',
        refreshToken: 'ref-token-456',
        expiraEnMs: 900000,
        usuario: fakeUser,
      })),
      logout: jasmine.createSpy('logout'),
    };

    const view = render(
      <AuthProvider service={mockService}>
        <ComponenteConsumidorAuth />
      </AuthProvider>
    );

    await act(async () => {
      fireEvent.click(view.getByTestId('btn-hacer-login'));
    });

    expect(mockService.login).toHaveBeenCalledWith('admin@duoc.cl', 'admin123');
    expect(view.getByTestId('auth-estado').textContent).toBe('AUTENTICADO');
    expect(view.getByTestId('auth-correo').textContent).toBe('admin@duoc.cl');
    expect(view.getByTestId('auth-admin').textContent).toBe('SI_ADMIN');
  });
});
