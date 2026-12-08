export function formatearPrecio(monto) {
  const numero = Number(monto);
  if (Number.isNaN(numero) || monto === null || monto === undefined) {
    return '$0';
  }
  const redondeado = Math.round(numero);
  const signo = redondeado < 0 ? '-' : '';
  const absStr = Math.abs(redondeado)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${signo}$${absStr}`;
}

export function formatearFecha(fechaIso) {
  if (!fechaIso) return '-';
  try {
    const d = new Date(fechaIso);
    if (Number.isNaN(d.getTime())) return String(fechaIso);
    return d.toLocaleDateString('es-CL', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return String(fechaIso);
  }
}

export function esCorreoValido(correo) {
  if (!correo || typeof correo !== 'string') return false;
  return /^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(correo.trim());
}

export function esRutValido(rut) {
  if (!rut || !rut.trim()) return true; // Opcional
  const limpio = rut.replace(/\./g, '').replace(/-/g, '').trim().toUpperCase();
  if (limpio.length < 8 || limpio.length > 9) return false;
  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);
  if (!/^\d+$/.test(cuerpo)) return false;

  let suma = 0;
  let multiplo = 2;
  for (let i = cuerpo.length - 1; i >= 0; i -= 1) {
    suma += Number(cuerpo[i]) * multiplo;
    multiplo = multiplo === 7 ? 2 : multiplo + 1;
  }
  const resto = 11 - (suma % 11);
  const dvEsperado = resto === 11 ? '0' : resto === 10 ? 'K' : String(resto);
  return dv === dvEsperado;
}

export function validarLogin({ correo, password }) {
  const errores = {};
  if (!correo || !correo.trim()) {
    errores.correo = 'El correo electrónico es obligatorio';
  } else if (!esCorreoValido(correo)) {
    errores.correo = 'Ingresa un correo electrónico válido';
  }
  if (!password || !password.trim()) {
    errores.password = 'La contraseña es obligatoria';
  } else if (password.trim().length < 6) {
    errores.password = 'La contraseña debe tener al menos 6 caracteres';
  }
  return errores;
}

export function validarRegistro({ nombre, correo, password, rut }) {
  const errores = {};
  if (!nombre || nombre.trim().length < 2) {
    errores.nombre = 'El nombre debe tener al menos 2 caracteres';
  }
  if (!correo || !esCorreoValido(correo)) {
    errores.correo = 'Ingresa un correo electrónico válido';
  }
  if (!password || password.trim().length < 6) {
    errores.password = 'La contraseña debe tener al menos 6 caracteres';
  }
  if (rut && rut.trim() && !esRutValido(rut)) {
    errores.rut = 'El RUT ingresado no es válido';
  }
  return errores;
}

export function validarCheckout({ direccionEnvio, metodoPago }) {
  const errores = {};
  if (!direccionEnvio || direccionEnvio.trim().length < 5) {
    errores.direccionEnvio = 'Ingresa una dirección de envío válida (mínimo 5 caracteres)';
  }
  if (!metodoPago || !metodoPago.trim()) {
    errores.metodoPago = 'Selecciona un método de pago';
  }
  return errores;
}

export function validarProducto({ codigo, nombre, precio, precioOferta, stock, stockCritico, categoriaId }) {
  const errores = {};
  if (!codigo || !codigo.trim()) {
    errores.codigo = 'El código del producto es obligatorio (ej. PET013)';
  }
  if (!nombre || nombre.trim().length < 3) {
    errores.nombre = 'El nombre debe tener al menos 3 caracteres';
  }
  const precioNum = Number(precio);
  if (!precio || Number.isNaN(precioNum) || precioNum <= 0) {
    errores.precio = 'El precio debe ser mayor a 0';
  }
  if (precioOferta !== '' && precioOferta !== null && precioOferta !== undefined) {
    const ofertaNum = Number(precioOferta);
    if (Number.isNaN(ofertaNum) || ofertaNum < 0) {
      errores.precioOferta = 'El precio de oferta no puede ser negativo';
    } else if (ofertaNum > 0 && ofertaNum >= precioNum) {
      errores.precioOferta = 'El precio de oferta debe ser menor al precio normal';
    }
  }
  const stockNum = Number(stock);
  if (stock === '' || stock === null || stock === undefined || Number.isNaN(stockNum) || stockNum < 0) {
    errores.stock = 'El stock debe ser 0 o mayor';
  }
  if (stockCritico !== '' && stockCritico !== null && stockCritico !== undefined) {
    const critNum = Number(stockCritico);
    if (Number.isNaN(critNum) || critNum < 0) {
      errores.stockCritico = 'El stock crítico no puede ser negativo';
    }
  }
  if (!categoriaId) {
    errores.categoriaId = 'Selecciona una categoría';
  }
  return errores;
}
