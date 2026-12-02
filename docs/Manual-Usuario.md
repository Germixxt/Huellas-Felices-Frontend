# 📖 Manual de Usuario por Rol — Huellas Felices PetShop (EP3 - DSY1104)

**Aplicación Web:** `http://localhost:5173`  
**API Gateway:** `http://localhost:8080/api/v1`  

---

## 1. Credenciales Oficiales de Prueba

| Rol | Correo Electrónico | Contraseña | RUN Chileno | Alcance en el Sistema |
| :--- | :--- | :--- | :--- | :--- |
| **Administrador (`ADMIN`)** | `admin@duoc.cl` | `admin123` | `11111111-1` | Control total de tienda y panel `/admin` (Dashboard, CRUD de Productos, Categorías, Órdenes, Reportes y Usuarios). |
| **Vendedor (`VENDEDOR`)** | `camila@duoc.cl` | `camila123` | `22222222-2` | Acceso acotado a `/admin/productos` (solo consulta de catálogo y stock, sin botones de crear/editar/eliminar) y `/admin/ordenes` (consulta y cambio de estado de boletas). |
| **Cliente (`CLIENTE`)** | `pedro@gmail.com` | `pedro123` | `12345678-5` | Navegación de catálogo, filtros, carrito, compra en Checkout, historial en `Mis Compras` y edición de `Mi Perfil`. |

---

## 2. Flujo para el Rol Cliente (`CLIENTE`)

1. **Registro e Inicio de Sesión (`/registro` y `/login`):**
   - Para crear una cuenta nueva, ingresa nombre, apellido, correo, contraseña (mínimo 6 caracteres) y un **RUN chileno válido con dígito verificador** (ej. `12345678-5`). Todo registro público recibe automáticamente el rol `CLIENTE`.
2. **Exploración del Catálogo (`/productos` y `/ofertas`):**
   - Filtra productos por categoría (`Collares y Correas`, `Accesorios e Identificación`, `Camas y Descanso`, `Juguetes y Recreación`, `Comederos y Platos`), busca por nombre o código (`PET001`..`PET012`) o activa el switch **🔥 Ofertas**.
3. **Carrito de Compras (`/carrito`) y Checkout (`/checkout`):**
   - Añade productos respetando el tope máximo de stock disponible.
   - En `/checkout`, ingresa la dirección de envío y selecciona el método de pago. Al confirmar, el sistema descuenta el stock real en MySQL y emite la boleta electrónica.
4. **Historial de Pedidos (`/mis-compras`):**
   - Revisa todas las boletas emitidas, sus productos, precios históricos y estado de despacho (`PAGADA`, `ENVIADA`, `ENTREGADA`, `ANULADA`).

> **[PEGAR CAPTURA CLIENTE 1 AQUÍ]**  
> *Vista del Catálogo de Productos (`http://localhost:5173/productos`) y Carrito de Compras.*

> **[PEGAR CAPTURA CLIENTE 2 AQUÍ]**  
> *Vista de Compra Exitosa y Mis Compras (`http://localhost:5173/mis-compras`).*

---

## 3. Flujo para el Rol Vendedor (`VENDEDOR`)

1. Inicia sesión con `camila@duoc.cl` / `camila123`.
2. En la barra superior del Panel de Administración verás **únicamente** las secciones autorizadas para tu rol:
   - **📦 Productos (`/admin/productos`):** Consulta de códigos, precios, ofertas y niveles de stock. Los botones de *"Nuevo Producto"*, *"Editar"* y *"Eliminar"* están ocultos y restringidos por seguridad.
   - **🧾 Órdenes (`/admin/ordenes`):** Visualización del detalle completo de cada boleta y actualización de su estado (`PENDIENTE`, `PAGADA`, `ENVIADA`, `ENTREGADA`, `ANULADA`). Si cambias una orden a `ANULADA`, el sistema repone automáticamente el stock en `ms-productos`.

> **[PEGAR CAPTURA VENDEDOR AQUÍ]**  
> *Vista de `/admin/productos` y `/admin/ordenes` iniciando sesión como `camila@duoc.cl` (`VENDEDOR`), evidenciando el menú acotado y la ausencia de botones de creación/edición/eliminación.*

---

## 4. Flujo para el Rol Administrador (`ADMIN`)

1. Inicia sesión con `admin@duoc.cl` / `admin123`.
2. Accede a todas las secciones del Panel de Administración (`/admin`):
   - **📊 Dashboard (`/admin`):** KPIs en tiempo real (Ingresos totales excluyendo boletas anuladas, productos activos, alertas de stock crítico y tabla de últimas ventas).
   - **📦 Productos (`/admin/productos`):** Creación, edición y eliminación lógica de productos, validando que `precioOferta < precio`.
   - **🏷️ Categorías (`/admin/categorias`):** Creación, edición y eliminación de categorías (protegido con `409 Conflict` si la categoría tiene productos asociados).
   - **🧾 Órdenes (`/admin/ordenes`):** Gestión integral de boletas.
   - **📈 Reportes (`/admin/reportes`):** Ticket promedio y valorización financiera del inventario agrupado por categoría.
   - **👥 Usuarios y Roles (`/admin/usuarios`):** Creación y edición de cuentas con validación de RUN chileno. El botón de eliminar se bloquea automáticamente sobre la propia cuenta del administrador en sesión para evitar auto-eliminación.

> **[PEGAR CAPTURA ADMIN 1 AQUÍ]**  
> *Dashboard Administrativo (`http://localhost:5173/admin`) con KPIs y alertas de Stock Crítico.*

> **[PEGAR CAPTURA ADMIN 2 AQUÍ]**  
> *Gestión de Usuarios y Roles (`http://localhost:5173/admin/usuarios`) con bloqueo de auto-eliminación.*
