# API CRUD de Usuarios (TypeScript + PostgreSQL + Docker)

Este proyecto es un backend educativo para aprender cómo construir un CRUD de usuarios con buenas prácticas básicas de estructura, validación y despliegue con Docker.

## Objetivo de aprendizaje

Al terminar de usar este proyecto deberías poder:

- Levantar una API con Node.js, Express y TypeScript.
- Conectarla a PostgreSQL.
- Probar endpoints CRUD en Postman.
- Ejecutar todo el stack con Docker Compose.

---

## 1. ¿Qué incluye el proyecto?

- API REST de usuarios (`/users`).
- Base de datos PostgreSQL con script de creación de tabla.
- pgAdmin para visualizar y administrar la base de datos.
- Estructura por capas:
  - `controller`: HTTP
  - `validator`: validaciones
  - `repository`: consultas SQL
  - `utils`: utilidades comunes

---

## 2. Tecnologías y librerías

### Runtime

- `express`: framework HTTP.
- `pg`: conexión y consultas a PostgreSQL.
- `dotenv`: carga de variables de entorno.

### Desarrollo

- `typescript`: tipado estático.
- `ts-node-dev`: ejecución en desarrollo con recarga.
- `@types/node`, `@types/express`, `@types/pg`: tipos para TypeScript.

---

## 3. Estructura del proyecto

```text
src/
   src.ts                        # Servidor y rutas
   config/config.ts              # Config + pool de PostgreSQL
   controllers/user.controller.ts
   repositories/user.repository.ts
   validators/user.validation.ts
   utils/db-error.ts
   model/user.ts
database/
   users.sql                     # Tabla users
docker-compose.yml              # backend + postgres + pgadmin
Dockerfile                      # Imagen del backend
```

---

## 4. Variables de entorno

Archivo `.env`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=app_db
DB_USER=postgres
DB_PASSWORD=postgres123

DATABASE_URL=postgresql://postgres:postgres123@localhost:5432/app_db

POSTGRES_DB=app_db
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres123

PGADMIN_DEFAULT_EMAIL=admin@local.com
PGADMIN_DEFAULT_PASSWORD=admin123
```

Nota: dentro de Docker, el backend usa `POSTGRES_HOST=postgres` (nombre del servicio), no `localhost`.

---

## 5. Cómo ejecutar el proyecto

## Opción A: Todo con Docker (recomendada)

1. Construir y levantar servicios:

```bash
docker compose up -d --build
```

1. Verificar servicios:

- Backend: `http://localhost:3000`
- PostgreSQL: `localhost:5432`
- pgAdmin: `http://localhost:5050`

1. Detener todo:

```bash
docker compose down
```

### Opción B: Backend local + DB en Docker

1. Levanta DB y pgAdmin:

```bash
docker compose up -d postgres pgadmin
```

1. Instala dependencias:

```bash
npm install
```

1. Ejecuta backend en desarrollo:

```bash
npm run dev
```

---

## 6. Rutas de la API (CRUD)

Base URL: `http://localhost:3000`

### 1) Crear usuario

- Método: `POST`
- URL: `/users`
- Body:

```json
{
   "username": "juan123",
   "email": "juan@mail.com",
   "password": "secreto123",
   "age": 28,
   "gender": "Masculino"
}
```

### 2) Listar usuarios

- Método: `GET`
- URL: `/users`

### 3) Obtener usuario por id

- Método: `GET`
- URL: `/users/:id`

### 4) Actualizar usuario

- Método: `PUT`
- URL: `/users/:id`
- Body:

```json
{
   "username": "juan_actualizado",
   "email": "juan_actualizado@mail.com",
   "password": "nuevaClave123",
   "age": 29,
   "gender": "Masculino"
}
```

### 5) Eliminar usuario

- Método: `DELETE`
- URL: `/users/:id`

---

## 7. Cómo probar en Postman (paso a paso)

### Paso 1: Crear colección

1. Crea una colección llamada `Users API`.
2. Agrega variable de colección:
    - `baseUrl = http://localhost:3000`

### Paso 2: Crear requests

- `POST {{baseUrl}}/users`
- `GET {{baseUrl}}/users`
- `GET {{baseUrl}}/users/1`
- `PUT {{baseUrl}}/users/1`
- `DELETE {{baseUrl}}/users/1`

### Paso 3: Agregar tests rápidos

Para respuestas exitosas:

```javascript
pm.test("Status code válido", function () {
   pm.expect([200, 201]).to.include(pm.response.code);
});
```

Para validaciones:

```javascript
pm.test("Valida error 400", function () {
   pm.response.to.have.status(400);
});
```

---

## 8. Seguridad aplicada actualmente

- Consultas SQL parametrizadas (`$1`, `$2`, etc.).
- Validación de campos y tipos en el payload.
- Límite de tamaño de JSON (`10kb`).
- Manejo de errores de DB sin exponer detalles internos al cliente.

Importante: por ahora la contraseña se almacena en texto plano. Próxima mejora recomendada: hashing con `bcrypt`.

---

## 9. Comandos útiles

```bash
# Desarrollo local
npm run dev

# Compilar TypeScript
npm run build

# Verificar tipos
npx tsc --noEmit

# Construir imagen del backend
docker compose build backend

# Levantar stack completo
docker compose up -d --build

# Ver logs del backend
docker compose logs -f backend
```

---

## 10. Solución de problemas rápida

- Si `postgres` no conecta, verifica que el backend en Docker use `POSTGRES_HOST=postgres`.
- Si ya tenías datos/estructura vieja, reinicia volúmenes:

```bash
docker compose down -v
docker compose up -d --build
```

- Si cambiaste TypeScript y no refleja cambios, reconstruye backend:

```bash
docker compose build backend
docker compose up -d backend
```
