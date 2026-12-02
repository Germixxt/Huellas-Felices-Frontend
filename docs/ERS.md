# 📋 Especificación de Requisitos de Software (ERS) — Huellas Felices PetShop (EP3 - DSY1104)

**Proyecto:** Plataforma E-Commerce Huellas Felices PetShop  
**Código de Asignatura:** DSY1104 — Desarrollo Fullstack II  
**Versión:** 3.0 (Arquitectura de Microservicios + React SPA)  

---

## 1. Propósito y Alcance del Sistema

**Huellas Felices PetShop** es un sistema de comercio electrónico diseñado para la comercialización de productos y accesorios para mascotas (collares, placas de identificación, camas ortopédicas, juguetes y comederos), integrando control de inventario en tiempo real, cálculo de ofertas, emisión de boletas con trazabilidad histórica y administración diferenciada por roles (`ADMIN`, `VENDEDOR`, `CLIENTE`).

---

## 2. Requisitos Funcionales (RF)

| Código | Módulo / Microservicio | Descripción del Requisito Funcional | Estado |
| :--- | :--- | :--- | :---: |
| **RF-01** | `ms-usuarios` | Permitir el registro público de clientes validando formato de correo único, contraseña encriptada con BCrypt (mín. 6 caracteres), **RUN chileno único con dígito verificador (Módulo 11)** y asignación forzada del rol `CLIENTE`. | ✅ Cumplido |
| **RF-02** | `ms-usuarios` | Autenticar usuarios mediante `POST /api/v1/auth/login` emitiendo un `accessToken` (15 min) y un `refreshToken` (7 días), devolviendo `401 Unauthorized` con mensaje genérico ante credenciales inválidas. | ✅ Cumplido |
| **RF-03** | `ms-usuarios` | Renovar tokens mediante `POST /api/v1/auth/refresh` aceptando exclusivamente tokens con claim `tipo=REFRESH` y rechazando `accessTokens` con `401`. | ✅ Cumplido |
| **RF-04** | `ms-usuarios` | Proveer el endpoint `GET /api/v1/auth/me` para validar y recuperar la sesión activa al recargar el navegador (`F5`). | ✅ Cumplido |
| **RF-05** | `ms-usuarios` | Permitir al `ADMIN` gestionar usuarios y roles (`GET`, `POST`, `PUT`, `DELETE /api/v1/usuarios`), bloqueando con `409 Conflict` cualquier intento de auto-eliminación del administrador en sesión. | ✅ Cumplido |
| **RF-06** | `ms-productos` | Exponer catálogo público de productos (`GET /api/v1/productos`, `/{id}`, `/ofertas`) y categorías (`GET /api/v1/categorias`) con campos calculados `precioFinal`, `enOferta` y `critico`. | ✅ Cumplido |
| **RF-07** | `ms-productos` | Restringir exclusivamente al rol `ADMIN` la creación, edición y eliminación de productos y categorías, así como la consulta de `GET /api/v1/productos/criticos`. | ✅ Cumplido |
| **RF-08** | `ms-productos` | Validar que `precioOferta < precio` (`400 Bad Request`), que el código del producto sea único (`409 Conflict`) y que no se elimine una categoría con productos asociados (`409 Conflict`). | ✅ Cumplido |
| **RF-09** | `ms-productos` | Exponer endpoints internos protegidos (`POST /api/v1/productos/stock/descontar` y `/stock/reponer`) con validación atómica Todo-o-Nada para comunicación exclusiva con `ms-ventas`. | ✅ Cumplido |
| **RF-10** | `ms-ventas` | Procesar compras en `POST /api/v1/boletas` recibiendo solo `{ productoId, cantidad }`, consultando precios reales y descontando stock en `ms-productos` vía `RestClient`, con soporte para `usuarioId` nullable y compensación automática si falla el guardado. | ✅ Cumplido |
| **RF-11** | `ms-ventas` | Almacenar copias históricas (snapshots) de los datos del cliente y de los productos/precios unitarios dentro de `Boleta` y `DetalleBoleta`. | ✅ Cumplido |
| **RF-12** | `ms-ventas` | Reponer automáticamente el stock en `ms-productos` cuando una boleta cambia su estado a `ANULADA` (`PATCH /api/v1/boletas/{id}/estado`) y excluir las boletas anuladas del cálculo de ingresos en `/api/v1/reportes/resumen`. | ✅ Cumplido |
| **RF-13** | `ecommerce-app` | Adaptar la interfaz según el rol: `VENDEDOR` solo visualiza Productos (sin botones de crear, editar ni eliminar) y gestiona Órdenes; `ADMIN` dispone de acceso completo. | ✅ Cumplido |

---

## 3. Requisitos No Funcionales (RNF)

| Código | Categoría | Descripción del Requisito No Funcional |
| :--- | :--- | :--- |
| **RNF-01** | **Arquitectura y Aislamiento de Datos** | Despliegue en contenedores Docker con 3 bases de datos MySQL 8 independientes (`petshop_usuarios`, `petshop_productos`, `petshop_ventas`) y un `api-gateway` en el puerto `8080`. |
| **RNF-02** | **Seguridad y Externalización** | Sesiones 100% Stateless (`SessionCreationPolicy.STATELESS`), contraseñas con BCrypt y secretos (`DB_PASSWORD`, `JWT_SECRET`) externalizados mediante variables de entorno (`.env.example`). |
| **RNF-03** | **Tolerancia a Fallos** | Si `ms-productos` no se encuentra disponible durante una compra, `ms-ventas` debe responder `503 Service Unavailable` en formato JSON estandarizado (`ApiError`). |
| **RNF-04** | **Calidad y Cobertura de Pruebas** | Suite de pruebas unitarias backend con JUnit 5 + Mockito (`mvn test`) y suite frontend con Karma + Jasmine (`npm test`) pasando al 100%. |
| **RNF-05** | **Documentación Interactiva** | Todos los microservicios exponen especificación OpenAPI 3 / Swagger UI pública en `/swagger-ui.html` con soporte de autorización `Bearer JWT`. |
