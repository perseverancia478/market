# Market Inventory API

API REST para gestión de inventario y ventas.

## Requisitos

- Node.js
- MySQL

## Instalación

1. Clonar el repositorio.
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Configurar variables de entorno en `.env`:
   ```
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASS=password
   DB_NAME=market_db
   JWT_SECRET=supersecretkey
   ```
4. Crear la base de datos en MySQL:
   ```sql
   CREATE DATABASE market_db;
   ```

## Ejecución

- **Desarrollo:**
  ```bash
  npm run dev
  ```
- **Producción:**
  ```bash
  npm start
  ```

## Documentación

Para generar la documentación de la API:
```bash
npm run doc
```
La documentación estará disponible en la carpeta `doc/` o accediendo a `http://localhost:3000/apidoc` cuando el servidor esté corriendo.

## Pruebas con Postman

Se incluye el archivo `market_api_collection.json` en la raíz del proyecto para facilitar las pruebas de la API.
Este archivo contiene una colección completa de endpoints configurados para Postman, incluyendo:
- **Auth:** Registro y Login (con scripts automáticos para gestión de tokens).
- **Productos:** CRUD completo para administradores.
- **Ventas:** Flujo de compra para clientes e historial.

Para usarlo, simplemente importa el archivo `market_api_collection.json` en tu aplicación Postman.

## Funcionalidades

- **Usuarios:** Registro y Login (Admin/Cliente).
- **Admin:** CRUD de productos, ver todas las ventas.
- **Cliente:** Comprar productos, ver historial de compras.


