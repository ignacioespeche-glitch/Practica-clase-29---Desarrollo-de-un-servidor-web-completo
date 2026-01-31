# Coder Eats – Backend

Proyecto desarrollado como práctica de la **Clase 29 – Desarrollo de un servidor web basado en capas**  
del curso **Programación Backend** de **Coderhouse**.

La aplicación implementa un servidor web con arquitectura por capas, persistencia en MongoDB Atlas
y endpoints para la gestión de **usuarios, negocios y órdenes**.

## Tecnologías utilizadas

- Node.js
- Express
- MongoDB Atlas
- Mongoose
- Dotenv
- Nodemon

## Arquitectura del proyecto

El servidor está estructurado siguiendo una **arquitectura por capas**:

- **Routes**: definición de endpoints
- **Controllers**: manejo de requests y responses
- **Services**: lógica de negocio
- **DAO / Models**: acceso a datos con Mongoose
- **Config**: conexión a base de datos y variables de entorno

## Estructura de carpetas
src/
├── config/
│ └── db.js
├── controllers/
├── dao/
│ └── models/
├── routes/
├── services/
├── app.js

## Endpoints disponibles

### Usuarios
- `GET /api/users`
- `POST /api/users`

### Negocios
- `GET /api/business`
- `POST /api/business`

### Órdenes
- `GET /api/orders`
- `POST /api/orders`

## Ejemplo de creación de orden

```json
{
  "userId": "ID_DEL_USUARIO",
  "businessId": "ID_DEL_NEGOCIO",
  "products": [0, 2]
}

**AUTOR: IGNACIO ESPECHE**