# StockMaster - Sistema de Gestión de Inventario

Aplicación web para gestionar el inventario de productos.

**Arquitectura:** React (frontend) → API REST con Node.js y Express (backend) → MongoDB Atlas (base de datos)

## Funcionalidades

- Registro de usuarios e inicio de sesión (contraseñas cifradas con bcrypt y sesión con JWT de 2 horas)
- Crear, consultar, actualizar y eliminar productos, con persistencia en MongoDB
- Validación de datos en el formulario y en el servidor
- Indicadores de total de productos y stock bajo (menos de 5 unidades)

**Alcance:** esta versión es una aplicación web. No incluye aplicación móvil nativa ni de escritorio. No maneja roles: todo usuario registrado puede gestionar el inventario.

## Estructura

```
backend/
  src/
    config/db.js         Conexión a MongoDB
    models/              Usuario y Producto
    controllers/         Lógica de autenticación y productos
    routes/              Rutas de la API
    middleware/          Verificación del token y manejo de errores
    app.js, server.js
  tests/api.test.js      Pruebas funcionales
  .env.example
frontend/
  src/
    components/          LoginForm, Navbar, ProductForm, ProductList
    services/            Comunicación con la API
    App.jsx, main.jsx
  .env.example
```

## Requisitos

- Node.js 20.19 o superior (recomendado: 22 LTS)
- Una cuenta de MongoDB Atlas con un clúster creado

## Configuración de MongoDB Atlas

1. En **Database Access**, crea un usuario con permiso de lectura y escritura.
2. En **Network Access**, agrega tu dirección IP actual.
3. En **Connect > Drivers**, copia la cadena de conexión.

## Ejecución

### 1. Backend

```bash
cd backend
npm install
cp .env.example .env     # En Windows (CMD): copy .env.example .env
```

Edita `backend/.env`:

| Variable | Descripción |
|---|---|
| `PORT` | Puerto de la API (3000) |
| `MONGODB_URI` | Cadena de conexión de Atlas con tu usuario y clave |
| `MONGODB_DB` | Nombre de la base de datos (`stockmaster_db`) |
| `JWT_SECRET` | Texto largo y aleatorio para firmar las sesiones |
| `FRONTEND_URL` | Dirección del frontend (`http://localhost:5173`) |

```bash
npm run dev
```

Debe mostrar `MongoDB conectado` y `API de StockMaster en http://localhost:3000`.

### 2. Frontend (en otra terminal)

```bash
cd frontend
npm install
npm run dev
```

Abre http://localhost:5173, crea una cuenta y registra productos.
Si cambias el puerto del backend, copia `frontend/.env.example` como `.env` y ajusta `VITE_API_URL`.

## API REST

| Método | Ruta | Descripción | Requiere token | Respuesta |
|---|---|---|---|---|
| GET | `/api/salud` | Estado del servidor | No | 200 |
| POST | `/api/auth/registro` | Crear usuario (`nombre`, `correo`, `password`) | No | 201 |
| POST | `/api/auth/login` | Iniciar sesión (`correo`, `password`) | No | 200 |
| GET | `/api/productos` | Listar productos | Sí | 200 |
| GET | `/api/productos/:id` | Consultar un producto | Sí | 200 |
| POST | `/api/productos` | Crear producto | Sí | 201 |
| PUT | `/api/productos/:id` | Actualizar producto | Sí | 200 |
| DELETE | `/api/productos/:id` | Eliminar producto | Sí | 204 |

Producto:

```json
{ "nombre": "Teclado USB", "categoria": "Periféricos", "cantidad": 15, "precio": 45000 }
```

Categorías válidas: Periféricos, Pantallas, Almacenamiento y Accesorios. La cantidad es un entero desde 0 y el precio mínimo es 100.

## Pruebas

Con el archivo `backend/.env` configurado:

```bash
cd backend
npm test
```

Se ejecutan 9 casos (CP-01 a CP-09) sobre la base `stockmaster_test`, que es independiente de los datos reales. Las pruebas borran los documentos de esa base antes y después de ejecutarse.

## Problemas frecuentes

| Mensaje | Solución |
|---|---|
| `bad auth` | Revisa usuario y clave en `MONGODB_URI`. Los caracteres especiales deben ir codificados (ej. `@` es `%40`). |
| `Could not connect to any servers` | Agrega tu IP en Network Access de Atlas. |
| `querySrv ECONNREFUSED` | Tu red bloquea la consulta DNS: prueba otra red o cambia el DNS (ej. 8.8.8.8). |
| `No hay conexión con el servidor` | Verifica que el backend esté encendido. |

## Autor

Andrés Felipe Cabrales Vargas - Análisis y Desarrollo de Software, ficha 3336249
