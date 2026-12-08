import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from './SearchBar';

describe('Componente: SearchBar.jsx', () => {
  it('invoca onChange al escribir en el buscador y permite limpiar el texto', () => {
    const changeSpy = jasmine.createSpy('onChange');
    render(<SearchBar valor="Collar" onChange={changeSpy} />);

    const input = screen.getByLabelText('Buscar productos');
    expect(input.value).toBe('Collar');

    fireEvent.change(input, { target: { value: 'Cama' } });
    expect(changeSpy).toHaveBeenCalledWith('Cama');

    const btnLimpiar = screen.getByLabelText('Limpiar búsqueda');
    fireEvent.click(btnLimpiar);
    expect(changeSpy).toHaveBeenCalledWith('');
  });
});
