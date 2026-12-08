# 🐾 Huellas Felices PetShop — Frontend SPA (`ecommerce-app/`)

Aplicación Single Page Application (SPA) en **React 19 + Vite + Bootstrap 5 + Axios** conectada en tiempo real al backend REST Stateless (`http://localhost:8080/api/v1`) con autenticación **JWT**, renovación transparente de tokens (`refreshToken`), control de acceso por roles (`ADMIN`, `VENDEDOR`, `CLIENTE`), carrito persistente con validación de stock y suite de 40 pruebas unitarias con **Karma + Jasmine**.

---

## 🛠️ Stack y Arquitectura Frontend

- **React 19 + React Router DOM v7**
- **Axios (`src/services/api.js`)**:
  - `baseURL`: `import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1'`
  - **Interceptor de petición:** inyecta `Authorization: Bearer <accessToken>` automáticamente.
  - **Interceptor de respuesta:** ante un `401 Unauthorized`, invoca `POST /auth/refresh` con el `refreshToken`, actualiza `localStorage` y reintenta la petición original sin interrumpir al usuario.
- **Servicios desacoplados por recurso (`src/services/`)**:
  - `authService.js`, `productoService.js`, `categoriaService.js`, `boletaService.js`, `usuarioService.js`, `reporteService.js`.
- **Custom Hooks y Utilidades**:
  - `src/hooks/useCarga.js`: gestión declarativa de `{ datos, cargando, error, recargar }` con limpieza de efecto (`activo = true/false`).
  - `src/utils/validaciones.js`: formateador de pesos chilenos (`$XX.XXX`), validador de RUT chileno y validaciones de formularios.
- **Contextos y Seguridad por Roles**:
  - `src/context/AuthContext.jsx` y `src/context/CartContext.jsx`
  - `src/auth/permisos.js` y `src/auth/ProtectedRoute.jsx`

---

## 📂 Estructura de Directorios

```text
ecommerce-app/
├── docs/
│   └── cobertura-testing.md       # Reporte detallado de cobertura y resultados de testing
├── public/img/                    # Imágenes locales de respaldo (cama, collar, juguete, placa, plato)
├── spec/
│   └── security.spec.js           # Pruebas de seguridad base
├── src/
│   ├── auth/                      # permisos.js (.spec.jsx), ProtectedRoute.jsx
│   ├── components/
│   │   ├── admin/                 # AdminLayout.jsx, StatCard.jsx, FormularioProducto.jsx
│   │   ├── common/                # ImagenProducto, Cargando, MensajeError, Aviso, ModalConfirmacion, Boton, CampoFormulario, EstadoBoleta
│   │   ├── layout/                # StoreLayout.jsx, Header.jsx, Footer.jsx
│   │   └── store/                 # ProductCard, ProductList, CategoryCard, SearchBar, FiltrosProductos, CartTable, FormularioCheckout, DetalleOrden
│   ├── context/                   # AuthContext.jsx (.spec.jsx), CartContext.jsx (.spec.jsx)
│   ├── hooks/                     # useCarga.js
│   ├── pages/
│   │   ├── admin/                 # Dashboard, ProductosAdmin, CategoriasAdmin, Ordenes, UsuariosAdmin, Reportes, Perfil
│   │   └── store/                 # Home, Productos, Ofertas, Categorias, DetalleProducto, Carrito, Checkout, CompraExitosa, PagoFallido, MisCompras, Login, Registro, Nosotros, Blogs, Contacto
│   ├── services/                  # api.js (.spec.jsx) y servicios por entidad
│   └── utils/                     # validaciones.js (.spec.jsx)
├── karma.conf.cjs                 # Configuración de Karma + Jasmine + esbuild
├── package.json
└── vite.config.js                 # Servidor de desarrollo configurado en puerto 5173
```

---

## 🚀 Comandos de Ejecución

### 1. Instalar dependencias
```bash
npm install
```

### 2. Levantar servidor de desarrollo
```bash
npm run dev
```
La aplicación estará disponible en **`http://localhost:5173`** (autorizado en la política CORS del backend).

### 3. Ejecutar pruebas unitarias (Karma + Jasmine)
```bash
npm test
```
Ejecuta las **15 suites (40 pruebas unitarias)** en `ChromeHeadless`. Revisa el detalle en [`docs/cobertura-testing.md`](docs/cobertura-testing.md).

### 4. Construir para producción
```bash
npm run build
```

---

## 🔑 Cuentas de Prueba

| Rol | Correo | Contraseña |
| :--- | :--- | :--- |
| **Administrador** | `admin@duoc.cl` | `admin123` |
| **Vendedor** | `camila@duoc.cl` | `camila123` |
| **Cliente** | `pedro@gmail.com` | `pedro123` |
