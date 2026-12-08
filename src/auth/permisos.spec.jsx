import {
  ROLES,
  tieneRol,
  esAdmin,
  esVendedor,
  puedeAccederPanelAdmin,
  puedeGestionarUsuarios,
  puedeGestionarCatalogo,
} from './permisos';

describe('Autenticación y Roles: permisos.js', () => {
  const admin = { id: 1, nombre: 'Admin', rol: ROLES.ADMIN };
  const vendedor = { id: 2, nombre: 'Camila', rol: ROLES.VENDEDOR };
  const cliente = { id: 3, nombre: 'Pedro', rol: ROLES.CLIENTE };

  it('esAdmin y puedeGestionarUsuarios solo retornan true para rol ADMIN', () => {
    expect(esAdmin(admin)).toBeTrue();
    expect(puedeGestionarUsuarios(admin)).toBeTrue();
    expect(esAdmin(vendedor)).toBeFalse();
    expect(puedeGestionarUsuarios(vendedor)).toBeFalse();
    expect(puedeGestionarUsuarios(cliente)).toBeFalse();
  });

  it('esVendedor identifica al rol VENDEDOR', () => {
    expect(esVendedor(vendedor)).toBeTrue();
    expect(esVendedor(admin)).toBeFalse();
  });

  it('puedeAccederPanelAdmin y puedeGestionarCatalogo permiten ADMIN y VENDEDOR pero no CLIENTE', () => {
    expect(puedeAccederPanelAdmin(admin)).toBeTrue();
    expect(puedeAccederPanelAdmin(vendedor)).toBeTrue();
    expect(puedeAccederPanelAdmin(cliente)).toBeFalse();
    expect(puedeGestionarCatalogo(vendedor)).toBeTrue();
    expect(puedeGestionarCatalogo(null)).toBeFalse();
  });

  it('tieneRol verifica pertenencia a una lista de roles', () => {
    expect(tieneRol(cliente, [ROLES.CLIENTE])).toBeTrue();
    expect(tieneRol(cliente, [ROLES.ADMIN, ROLES.VENDEDOR])).toBeFalse();
  });
});
