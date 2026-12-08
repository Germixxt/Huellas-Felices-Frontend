import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Boton from './Boton';

describe('Componente: Boton.jsx', () => {
  it('renderiza el texto hijo y dispara onClick al hacer clic', () => {
    const spy = jasmine.createSpy('onClick');
    render(<Boton onClick={spy}>Guardar Cambios</Boton>);

    const btn = screen.getByRole('button', { name: /Guardar Cambios/i });
    expect(btn).toBeTruthy();
    fireEvent.click(btn);
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('muestra indicador de carga y queda deshabilitado cuando cargando=true', () => {
    render(<Boton cargando>Enviar</Boton>);
    const btn = screen.getByRole('button');
    expect(btn.disabled).toBeTrue();
    expect(btn.textContent).toContain('Procesando');
  });
});
