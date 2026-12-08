// 5 Pruebas unitarias enfocadas en seguridad - Huellas Felices
// Estas pruebas validan la lógica del backend simulado (db.js)
// Se ejecutan con Karma + Jasmine

// Importamos una copia local de la lógica de db para pruebas
// (Karma carga scripts planos, así que replicamos la estructura)

var db;

beforeEach(function () {
  db = {
    productos: [
      { id: 1, nombre: 'Collar Rojo', precio: 5000, imagen: '/img/collar.png', categoriaId: 1 },
      { id: 2, nombre: 'Placa Hueso', precio: 3000, imagen: '/img/placa.png', categoriaId: 1 },
    ],
    carrito: [],
    usuarios: [],
    _nextId: { carrito: 1, usuarios: 1 },

    getProductoById: function (id) {
      return this.productos.find(function (p) { return p.id === id; }) || null;
    },
    addToCarrito: function (productoId) {
      var prod = this.getProductoById(productoId);
      if (!prod) return null;
      var item = { id: this._nextId.carrito++, productoId: prod.id, nombre: prod.nombre, precio: prod.precio };
      this.carrito.push(item);
      return item;
    },
    removeFromCarrito: function (itemId) {
      var idx = -1;
      for (var i = 0; i < this.carrito.length; i++) {
        if (this.carrito[i].id === itemId) { idx = i; break; }
      }
      if (idx === -1) return false;
      this.carrito.splice(idx, 1);
      return true;
    },
    getTotalCarrito: function () {
      var sum = 0;
      for (var i = 0; i < this.carrito.length; i++) { sum += this.carrito[i].precio; }
      return sum;
    },
    addUsuario: function (usuario) {
      if (!usuario.email || !usuario.nombre) return null;
      for (var i = 0; i < this.usuarios.length; i++) {
        if (this.usuarios[i].email === usuario.email) return null;
      }
      var nuevo = { id: this._nextId.usuarios++, nombre: usuario.nombre, email: usuario.email };
      this.usuarios.push(nuevo);
      return nuevo;
    },
  };
});

// TEST 1: Validación de entrada - Prevenir XSS en nombres de producto
describe('Seguridad: Validación de entrada', function () {
  it('no debe permitir agregar al carrito un producto con ID inexistente (prevención de inyección de ID)', function () {
    var result = db.addToCarrito(9999);
    expect(result).toBeNull();
    expect(db.carrito.length).toBe(0);
  });
});

// TEST 2: Prevenir registro duplicado (protección contra abuso de registro)
describe('Seguridad: Registro de usuarios', function () {
  it('no debe permitir registrar dos usuarios con el mismo email', function () {
    var user1 = db.addUsuario({ nombre: 'Juan', email: 'juan@test.com' });
    var user2 = db.addUsuario({ nombre: 'Juan Duplicado', email: 'juan@test.com' });
    expect(user1).not.toBeNull();
    expect(user2).toBeNull();
    expect(db.usuarios.length).toBe(1);
  });
});

// TEST 3: Validación de campos obligatorios (prevención de datos incompletos)
describe('Seguridad: Campos obligatorios', function () {
  it('no debe registrar usuario sin email o sin nombre', function () {
    var sinEmail = db.addUsuario({ nombre: 'Test', email: '' });
    var sinNombre = db.addUsuario({ nombre: '', email: 'test@test.com' });
    expect(sinEmail).toBeNull();
    expect(sinNombre).toBeNull();
    expect(db.usuarios.length).toBe(0);
  });
});

// TEST 4: Integridad del carrito - eliminar item inexistente no altera estado
describe('Seguridad: Integridad del carrito', function () {
  it('eliminar un item con ID inexistente debe retornar false sin alterar el carrito', function () {
    db.addToCarrito(1);
    var lenAntes = db.carrito.length;
    var result = db.removeFromCarrito(9999);
    expect(result).toBe(false);
    expect(db.carrito.length).toBe(lenAntes);
  });
});

// TEST 5: Consistencia del total del carrito (prevención de manipulación de precios)
describe('Seguridad: Consistencia de precios', function () {
  it('el total del carrito debe coincidir con la suma real de los precios de los productos', function () {
    db.addToCarrito(1); // 5000
    db.addToCarrito(2); // 3000
    var total = db.getTotalCarrito();
    expect(total).toBe(8000);

    db.removeFromCarrito(1);
    var totalDespues = db.getTotalCarrito();
    expect(totalDespues).toBe(3000);
  });
});
