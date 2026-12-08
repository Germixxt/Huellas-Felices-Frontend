import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import FormularioCheckout from './FormularioCheckout';

describe('Componente: FormularioCheckout.jsx', () => {
  it('muestra error de validación si se intenta enviar sin dirección de envío', () => {
    const submitSpy = jasmine.createSpy('onSubmit');
    render(<FormularioCheckout direccionInicial="" onSubmit={submitSpy} />);

    fireEvent.click(screen.getByRole('button', { name: /Confirmar Compra/i }));

    expect(submitSpy).not.toHaveBeenCalled();
    expect(screen.getByText(/Ingresa una dirección de envío válida/i)).toBeTruthy();
  });

  it('envía direccionEnvio y metodoPago cuando los datos son válidos', () => {
    const submitSpy = jasmine.createSpy('onSubmit');
    render(
      <FormularioCheckout
        direccionInicial="Av. Pedro de Valdivia 481, Providencia"
        onSubmit={submitSpy}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /Confirmar Compra/i }));

    expect(submitSpy).toHaveBeenCalledWith({
      direccionEnvio: 'Av. Pedro de Valdivia 481, Providencia',
      metodoPago: 'Tarjeta de Crédito',
    });
  });
});
