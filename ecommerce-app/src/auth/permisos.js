export const ROLES = {
  ADMIN: 'ADMIN',
  VENDEDOR: 'VENDEDOR',
  CLIENTE: 'CLIENTE',
};

export function tieneRol(usuario, rolesPermitidos = []) {
  if (!usuario || !usuario.rol) return false;
  if (!Array.isArray(rolesPermitidos) || rolesPermitidos.length === 0) return true;
  return rolesPermitidos.includes(usuario.rol);
}

export function esAdmin(usuario) {
  return Boolean(usuario && usuario.rol === ROLES.ADMIN);
}

export function esVendedor(usuario) {
  return Boolean(usuario && usuario.rol === ROLES.VENDEDOR);
}

export function puedeAccederPanelAdmin(usuario) {
  return tieneRol(usuario, [ROLES.ADMIN, ROLES.VENDEDOR]);
}

export function puedeGestionarUsuarios(usuario) {
  return esAdmin(usuario);
}

export function puedeGestionarCatalogo(usuario) {
  return tieneRol(usuario, [ROLES.ADMIN, ROLES.VENDEDOR]);
}

export function puedeComprar(usuario) {
  return Boolean(usuario && usuario.rol);
}
