# 🐾 Huellas Felices PetShop — Arquitectura de Microservicios (`backend/`)

Ecosistema backend REST Stateless para **Huellas Felices PetShop** (Evaluación Parcial N° 3 - `DSY1104`), compuesto por **3 microservicios Spring Boot 3.3.5 (Java 21)** independientes + **API Gateway (`Spring Cloud Gateway MVC`)** y **3 bases de datos MySQL 8.0 separadas**.

---

## 🏗️ Microservicios y Puertos

| Servicio | Puerto | Base de Datos MySQL | Swagger UI |
| :--- | :---: | :--- | :--- |
| **`api-gateway`** | `8080` | N/A | Enrutador central (`http://localhost:8080/api/v1/...`) |
| **`ms-usuarios`** | `8081` | `petshop_usuarios` | `http://localhost:8081/swagger-ui.html` |
| **`ms-productos`** | `8082` | `petshop_productos` | `http://localhost:8082/swagger-ui.html` |
| **`ms-ventas`** | `8083` | `petshop_ventas` | `http://localhost:8083/swagger-ui.html` |
| **`mysql`** | `3307:3306` | `petshop_usuarios`, `petshop_productos`, `petshop_ventas` | N/A |

---

## ⚙️ Variables de Entorno (`.env.example`)

Las credenciales (`DB_PASSWORD`, `JWT_SECRET`, `INTERNAL_API_KEY`) están externalizadas.Revisa [`.env.example`](.env.example).

---

## 🚀 Levantar Ecosistema con Docker Compose

```bash
cd backend
docker compose up -d --build
```

---

## 🧪 Ejecutar Pruebas Unitarias (`mvn test`)

```bash
cd backend
mvn test
```
Ejecuta las **34 pruebas unitarias** distribuidas en `ms-usuarios` (17 tests), `ms-productos` (12 tests) y `ms-ventas` (5 tests).

---

## 📬 Colección Postman Oficial (14 Casos Sección 10.3)

Importa en Postman el archivo [`postman/PetShop-EP3.postman_collection.json`](postman/PetShop-EP3.postman_collection.json) para ejecutar los 14 casos de prueba automatizados con `pm.test`.
