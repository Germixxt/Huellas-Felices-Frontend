# 🧪 Reporte de Cobertura y Pruebas Unitarias — Huellas Felices SPA

**Proyecto:** Huellas Felices PetShop (`ecommerce-app`)  
**Stack de Pruebas:** Karma v6.4 + Jasmine v5.1 + ChromeHeadless + Preprocesador `esbuild` + `@testing-library/react`  
**Comando de Ejecución:** `npm test` (`karma start karma.conf.cjs`)  
**Resultado de Ejecución:** **40 de 40 pruebas aprobadas (`100% SUCCESS`)**

---

## 📈 Métricas Oficiales de Cobertura (Istanbul / `karma-coverage`)

| Métrica | Porcentaje | Detalle |
| :--- | :---: | :---: |
| **Statements (Sentencias)** | **55.46%** | `325 / 586` |
| **Branches (Ramas)** | **55.10%** | `243 / 441` |
| **Functions (Funciones)** | **55.47%** | `81 / 146` |
| **Lines (Líneas)** | **57.16%** | `311 / 544` |

*(Los módulos críticos de negocio y UI alcanzan entre **80% y 100%** de cobertura de líneas: `validaciones.js` 83.54%, `permisos.js` 90.00%, `components/common` 87.50%, `components/store` 82.97%, `Dashboard.jsx` 100.00%).*

---

## 📊 Resumen de Suites Ejecutadas

| Suite / Archivo | Categoría | Casos de Prueba | Estado |
| :--- | :--- | :---: | :---: |
| `src/utils/validaciones.spec.jsx` | Utilidades y Validaciones | 6 | ✅ PASS |
| `src/auth/permisos.spec.jsx` | Control de Acceso por Roles (RBAC) | 4 | ✅ PASS |
| `src/services/api.spec.jsx` | Cliente Axios e Interceptores JWT | 4 | ✅ PASS |
| `src/context/AuthContext.spec.jsx` | Contexto de Sesión y Autenticación | 3 | ✅ PASS |
| `src/context/CartContext.spec.jsx` | Contexto de Carrito y Control de Stock | 2 | ✅ PASS |
| `src/components/common/Boton.spec.jsx` | Componente UI Común | 2 | ✅ PASS |
| `src/components/common/MensajeError.spec.jsx` | Componente UI Común | 2 | ✅ PASS |
| `src/components/store/SearchBar.spec.jsx` | Componente de Tienda | 1 | ✅ PASS |
| `src/components/store/CartTable.spec.jsx` | Componente de Tienda | 2 | ✅ PASS |
| `src/components/store/ProductList.spec.jsx` | Componente de Tienda | 2 | ✅ PASS |
| `src/components/store/FormularioCheckout.spec.jsx` | Componente de Tienda | 2 | ✅ PASS |
| `src/pages/store/Login.spec.jsx` | Página de Autenticación | 2 | ✅ PASS |
| `src/pages/store/Checkout.spec.jsx` | Página de Compra / Boleta | 2 | ✅ PASS |
| `src/pages/admin/Admin.spec.jsx` | Panel Administrativo (`Dashboard`) | 1 | ✅ PASS |
| `spec/security.spec.js` | Suite de Seguridad Base | 5 | ✅ PASS |
| **TOTAL** | **15 Suites Automatizadas** | **40** | **100% PASS** |

---

## 🔍 Detalle de Cobertura Funcional por Módulo

### 1. Validaciones y Formateo (`validaciones.spec.jsx`)
- Formateo de moneda chilena (`$5.000`, `$15.990`, `$0`).
- Validación de formato de correo electrónico y dígito verificador de RUT chileno (`esRutValido`).
- Validación de formularios de Login, Registro, Checkout y Administración de Productos (incluyendo regla de negocio `precioOferta < precio`).

### 2. Seguridad y Control de Roles (`permisos.spec.jsx`)
- Verificación de permisos para `ADMIN`, `VENDEDOR` y `CLIENTE`.
- Restricción exclusiva de gestión de usuarios a `ADMIN` (`puedeGestionarUsuarios`).
- Acceso compartido al panel administrativo y catálogo para `ADMIN` y `VENDEDOR` (`puedeAccederPanelAdmin`, `puedeGestionarCatalogo`).

### 3. Comunicación HTTP e Interceptores JWT (`api.spec.jsx`)
- Verificación de `baseURL` apuntando a `http://localhost:8080/api/v1`.
- Inyección automática de cabecera `Authorization: Bearer <accessToken>` desde `localStorage`.
- Limpieza atómica de credenciales (`hf_access_token`, `hf_refresh_token`, `hf_user`) ante cierre o expiración de sesión.

### 4. Estado Global (`AuthContext.spec.jsx` y `CartContext.spec.jsx`)
- Inicialización de sesión desde `localStorage`, transición de estado al autenticar con `login()` y limpieza con `logout()`.
- Cálculo de subtotales y totales respetando `precioFinal` (precio de oferta cuando aplica) y tope máximo según `stock` disponible del producto.

### 5. Componentes y Páginas (`Boton`, `MensajeError`, `SearchBar`, `CartTable`, `ProductList`, `FormularioCheckout`, `Login`, `Checkout`, `Admin`)
- Renderizado de estados de carga, alertas de error con botón de reintento, filtrado de búsqueda, tabla interactiva del carrito, validación de checkout y visualización de KPIs reales en el Dashboard administrativo.
