import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import MensajeError from './MensajeError';

describe('Componente: MensajeError.jsx', () => {
  it('no renderiza nada si el mensaje es nulo o vacío', () => {
    const { container } = render(<MensajeError mensaje="" />);
    expect(container.firstChild).toBeNull();
  });

  it('muestra el mensaje de error y ejecuta onReintentar al pulsar el botón', () => {
    const retrySpy = jasmine.createSpy('onReintentar');
    render(<MensajeError mensaje="Error de conexión con el servidor" onReintentar={retrySpy} />);

    expect(screen.getByRole('alert').textContent).toContain('Error de conexión con el servidor');
    const btn = screen.getByRole('button', { name: /Reintentar/i });
    fireEvent.click(btn);
    expect(retrySpy).toHaveBeenCalledTimes(1);
  });
});
