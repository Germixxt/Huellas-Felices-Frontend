# 🐾 Huellas Felices PetShop — Proyecto Fullstack Semestral EP3 (3 Microservicios + API Gateway + React 19 + MySQL + Docker)

Plataforma integral de comercio electrónico y gestión de tienda de mascotas (**Huellas Felices PetShop**), implementada de extremo a extremo cumpliendo al 100% con los requisitos de la **Evaluación Parcial N° 3 (DSY1104 - Desarrollo Fullstack II)**:

- **Arquitectura de Microservicios (`backend/`):**
  - **`api-gateway` (`:8080`):** Spring Cloud Gateway MVC enrutando tráfico desde React y gestionando CORS (`5173`, `3000`, `3001`, `3002`).
  - **`ms-usuarios` (`:8081`, BD `petshop_usuarios`):** Autenticación JWT (`accessToken` + `refreshToken`), `GET /api/v1/auth/me`, validación obligatoria y única de **RUN chileno con dígito verificador**, BCrypt y bloqueo de auto-eliminación de `ADMIN`.
  - **`ms-productos` (`:8082`, BD `petshop_productos`):** Catálogo, categorías, validación `precioOferta < precio`, protección `409` al eliminar categorías con productos, `/productos/criticos` y mutaciones exclusivas de `ADMIN`, imágenes estáticas `/img/productos/**` y endpoints internos atómicos de stock (`/stock/descontar` y `/stock/reponer`).
  - **`ms-ventas` (`:8083`, BD `petshop_ventas`):** Emisión de boletas con snapshots históricos y `usuarioId` nullable, comunicación HTTP síncrona vía **`RestClient`** con `ms-productos`, compensación automática de stock si falla el guardado, retorno de `503 Service Unavailable` si `ms-productos` no responde, reposición al cambiar estado a `ANULADA` y reportes excluyendo boletas anuladas.
- **Frontend SPA (`ecommerce-app/` en `http://localhost:5173`):** React 19, Vite (`strictPort: true` en `5173`), Axios con interceptores JWT y refresh automático, validación de sesión en recarga (`F5`) vía `GET /api/v1/auth/me`, menú y permisos diferenciados por rol (`VENDEDOR` solo consulta Productos y gestiona Órdenes) y **40 pruebas unitarias Karma + Jasmine**.
- **Documentación Oficial (`docs/`):**
  - [`docs/Documento-Integracion.md`](docs/Documento-Integracion.md)
  - [`docs/Manual-Usuario.md`](docs/Manual-Usuario.md)
  - [`docs/ERS.md`](docs/ERS.md)

---

## 🚀 Puesta en Marcha Rápida

### 1. Levantar los 3 Microservicios + API Gateway + MySQL (Docker Compose)
```bash
cd backend
docker compose up -d --build
```
- **API Gateway:** `http://localhost:8080/api/v1/productos`
- **Swagger `ms-usuarios`:** `http://localhost:8081/swagger-ui.html`
- **Swagger `ms-productos`:** `http://localhost:8082/swagger-ui.html`
- **Swagger `ms-ventas`:** `http://localhost:8083/swagger-ui.html`

### 2. Levantar Frontend React SPA (`http://localhost:5173`)
```bash
cd ecommerce-app
npm install
npm run dev
```

---

## 🔑 Credenciales de Prueba

| Rol | Correo | Contraseña | RUN Chileno |
| :--- | :--- | :--- | :--- |
| **`ADMIN`** | `admin@duoc.cl` | `admin123` | `11111111-1` |
| **`VENDEDOR`** | `camila@duoc.cl` | `camila123` | `22222222-2` |
| **`CLIENTE`** | `pedro@gmail.com` | `pedro123` | `12345678-5` |

---

## 🧪 Ejecución de Pruebas Unitarias

- **Backend (34 tests JUnit 5 + Mockito en los 3 microservicios):**
  ```bash
  cd backend
  mvn test
  ```
- **Frontend (40 tests Karma + Jasmine en ChromeHeadless):**
  ```bash
  cd ecommerce-app
  npm test
  ```
