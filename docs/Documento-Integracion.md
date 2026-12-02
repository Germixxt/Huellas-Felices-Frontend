# 📘 Documento de Integración Fullstack — Huellas Felices PetShop (EP3 - DSY1104)

**Asignatura:** Desarrollo Fullstack II (`DSY1104`)  
**Evaluación:** Evaluación Parcial N° 3  
**Proyecto:** Huellas Felices PetShop — Tienda de Productos y Accesorios para Mascotas  

---

## 1. Arquitectura General de Microservicios y Frontend

El sistema está compuesto por **3 microservicios Spring Boot 3.3.5 (Java 21)** independientes, un **API Gateway (`Spring Cloud Gateway MVC`)**, **3 bases de datos MySQL 8.0 separadas**, y una aplicación frontend **Single Page Application (SPA) en React 19 + Vite (`http://localhost:5173`)**.

```mermaid
flowchart LR
    FE["Frontend React SPA<br/>(http://localhost:5173)"]
    GW["api-gateway<br/>(:8080)"]
    MSU["ms-usuarios<br/>(:8081)"]
    MSP["ms-productos<br/>(:8082)"]
    MSV["ms-ventas<br/>(:8083)"]
    DBU[("MySQL: petshop_usuarios")]
    DBP[("MySQL: petshop_productos")]
    DBV[("MySQL: petshop_ventas")]

    FE -->|"Axios + Bearer JWT"| GW
    GW -->|"/api/v1/auth/**<br/>/api/v1/usuarios/**<br/>/api/v1/perfil/**"| MSU
    GW -->|"/api/v1/productos/**<br/>/api/v1/categorias/**<br/>/img/**"| MSP
    GW -->|"/api/v1/boletas/**<br/>/api/v1/reportes/**"| MSV
    MSV -->|"RestClient + X-Internal-Key<br/>(/stock/descontar, /stock/reponer)"| MSP
    MSU --> DBU
    MSP --> DBP
    MSV --> DBV
```

---

## 2. Detalle de Microservicios y Bases de Datos

| Servicio | Puerto | Base de Datos MySQL | Swagger UI | Responsabilidad Principal |
| :--- | :---: | :--- | :--- | :--- |
| **`api-gateway`** | `8080` | N/A | N/A | Punto de entrada único para React, enrutamiento HTTP y política CORS global (`5173`, `3000`, `3001`, `3002`). |
| **`ms-usuarios`** | `8081` | `petshop_usuarios` | `http://localhost:8081/swagger-ui.html` | Registro con validación de RUN chileno único, login BCrypt, emisión/validación de `accessToken` y `refreshToken`, `/auth/me` y CRUD de usuarios/roles. |
| **`ms-productos`** | `8082` | `petshop_productos` | `http://localhost:8082/swagger-ui.html` | CRUD de productos y categorías, cálculo de ofertas (`precioOferta < precio`), alertas de stock crítico, imágenes estáticas y endpoints internos atómicos de stock. |
| **`ms-ventas`** | `8083` | `petshop_ventas` | `http://localhost:8083/swagger-ui.html` | Emisión de boletas con snapshots históricos, comunicación vía `RestClient` hacia `ms-productos`, compensación automática ante errores y reportes excluyendo anuladas. |

---

## 3. Comunicación Inter-Microservicios (`ms-ventas` ↔ `ms-productos`)

1. **Seguridad de Precios (Zero Client Trust):** El frontend en [`Checkout.jsx`](file:///c:/Users/felipe/Downloads/Mi-pagina-web/Mi-pagina-web/ecommerce-app/src/pages/store/Checkout.jsx) envía únicamente `{ direccionEnvio, metodoPago, items: [{ productoId, cantidad }] }` sin incluir precios.
2. **Descuento Atómico Todo-o-Nada:** `ms-ventas` invoca mediante `RestClient` el endpoint interno `POST http://ms-productos:8082/api/v1/productos/stock/descontar` adjuntando la cabecera `X-Internal-Key`. `ms-productos` verifica que todos los productos tengan stock disponible; si falta stock en cualquiera de ellos, aborta la transacción y devuelve `409 Conflict`.
3. **Compensación Transaccional (Saga):** Si el descuento de stock en `ms-productos` es exitoso pero falla el guardado local de la boleta en `petshop_ventas`, `BoletaService` captura la excepción e invoca `POST /api/v1/productos/stock/reponer` para revertir el stock descontado.
4. **Resiliencia (`503 Service Unavailable`):** Si `ms-productos` se encuentra apagado o inaccesible (`ResourceAccessException`), `GlobalExceptionHandler` devuelve un código semántico `503 Service Unavailable` con estructura `ApiError`.

---

## 4. Integración de Seguridad JWT en React (`ecommerce-app/`)

- **Persistencia en Recarga (`F5`):** Al iniciar [`AuthContext.jsx`](file:///c:/Users/felipe/Downloads/Mi-pagina-web/Mi-pagina-web/ecommerce-app/src/context/AuthContext.jsx), si existe un `accessToken` en `localStorage`, se mantiene `cargandoAuth = true` y se consulta `GET /api/v1/auth/me` antes de permitir que [`ProtectedRoute.jsx`](file:///c:/Users/felipe/Downloads/Mi-pagina-web/Mi-pagina-web/ecommerce-app/src/auth/ProtectedRoute.jsx) redirija a `/login`.
- **Renovación Transparente (`Refresh Token`):** El interceptor de respuesta en [`api.js`](file:///c:/Users/felipe/Downloads/Mi-pagina-web/Mi-pagina-web/ecommerce-app/src/services/api.js) intercepta errores `401 Unauthorized`, solicita un nuevo par de tokens en `POST /api/v1/auth/refresh` y reintenta la petición original automáticamente.

---

## 5. Evidencias Visuales de Integración (Marcadores para Capturas)

> **[PEGAR CAPTURA 1 AQUÍ]**  
> *Swagger UI de `ms-usuarios` (`http://localhost:8081/swagger-ui.html`) con modal `Authorize` (Bearer JWT) activo.*

> **[PEGAR CAPTURA 2 AQUÍ]**  
> *Swagger UI de `ms-productos` (`http://localhost:8082/swagger-ui.html`) mostrando endpoints de productos, categorías y stock.*

> **[PEGAR CAPTURA 3 AQUÍ]**  
> *Swagger UI de `ms-ventas` (`http://localhost:8083/swagger-ui.html`) mostrando endpoints de boletas y reportes.*

> **[PEGAR CAPTURA 4 AQUÍ]**  
> *Collection Runner de Postman ejecutando los 14 casos de prueba de `PetShop-EP3.postman_collection.json` con 100% PASS.*
