import {
  formatearPrecio,
  esCorreoValido,
  esRutValido,
  validarLogin,
  validarRegistro,
  validarCheckout,
  validarProducto,
} from './validaciones';

describe('Utilidades: validaciones.js', () => {
  it('formatearPrecio debe dar formato de pesos chilenos ($XX.XXX)', () => {
    expect(formatearPrecio(5000)).toBe('$5.000');
    expect(formatearPrecio(15990)).toBe('$15.990');
    expect(formatearPrecio(0)).toBe('$0');
    expect(formatearPrecio(null)).toBe('$0');
  });

  it('esCorreoValido debe validar formatos de email correctamente', () => {
    expect(esCorreoValido('admin@duoc.cl')).toBeTrue();
    expect(esCorreoValido('pedro@gmail.com')).toBeTrue();
    expect(esCorreoValido('correo-invalido')).toBeFalse();
    expect(esCorreoValido('')).toBeFalse();
  });

  it('esRutValido debe verificar el dígito verificador chileno', () => {
    expect(esRutValido('11.111.111-1')).toBeTrue();
    expect(esRutValido('')).toBeTrue(); // Opcional
    expect(esRutValido('11.111.111-9')).toBeFalse();
  });

  it('validarLogin debe detectar correo o contraseña inválidos', () => {
    const errVacio = validarLogin({ correo: '', password: '' });
    expect(errVacio.correo).toBeDefined();
    expect(errVacio.password).toBeDefined();

    const ok = validarLogin({ correo: 'admin@duoc.cl', password: 'admin123' });
    expect(Object.keys(ok).length).toBe(0);
  });

  it('validarRegistro y validarCheckout deben validar campos obligatorios', () => {
    const errReg = validarRegistro({ nombre: 'A', correo: 'malo', password: '123' });
    expect(errReg.nombre).toBeDefined();
    expect(errReg.correo).toBeDefined();
    expect(errReg.password).toBeDefined();

    const errCheck = validarCheckout({ direccionEnvio: '123', metodoPago: '' });
    expect(errCheck.direccionEnvio).toBeDefined();
    expect(errCheck.metodoPago).toBeDefined();
  });

  it('validarProducto debe impedir precioOferta mayor o igual al precio normal', () => {
    const err = validarProducto({
      codigo: 'PET001',
      nombre: 'Collar',
      precio: 5000,
      precioOferta: 6000,
      stock: 10,
      categoriaId: 1,
    });
    expect(err.precioOferta).toBeDefined();
  });
});
