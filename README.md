# JJ Pizza - Backend API

Backend REST API para la aplicación de menú digital de Pizzería JJ, desarrollado con Node.js, Express y MongoDB Atlas.

## 🚀 Tecnologías

- **Node.js** - Runtime de JavaScript
- **Express** - Framework web
- **MongoDB Atlas** - Base de datos en la nube
- **Mongoose** - ODM para MongoDB
- **CORS** - Manejo de peticiones cross-origin
- **dotenv** - Gestión de variables de entorno

## 📋 Requisitos Previos

- Node.js v16 o superior
- npm o yarn
- Cuenta de MongoDB Atlas

## 🔧 Instalación

1. **Clonar el repositorio:**
```bash
git clone https://github.com/TU_USUARIO/jj-pizza-backend.git
cd jj-pizza-backend
```

2. **Instalar dependencias:**
```bash
npm install
```

3. **Configurar variables de entorno:**

Crea un archivo `.env` en la raíz del proyecto basado en `.env.example`:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales de MongoDB Atlas:

```env
MONGODB_URI=mongodb+srv://tu-usuario:tu-password@cluster.mongodb.net/jjpizza?appName=Cluster0
PORT=5000
```

4. **Poblar la base de datos (opcional):**
```bash
npm run seed
```

Este comando insertará 20 productos de ejemplo en la base de datos.

## 🏃‍♂️ Ejecutar el Servidor

### Modo Desarrollo (con hot-reload)
```bash
npm run dev
```

### Modo Producción
```bash
npm start
```

El servidor estará disponible en `http://localhost:5000`

## 📡 API Endpoints

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/products` | Obtener todos los productos |
| GET | `/api/products/:id` | Obtener un producto por ID |
| POST | `/api/products` | Crear un nuevo producto |
| PUT | `/api/products/:id` | Actualizar un producto |
| DELETE | `/api/products/:id` | Eliminar un producto |

### Ejemplo de Producto

```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Pizza Margarita",
  "description": "Clásica pizza con salsa de tomate, mozzarella fresca y albahaca",
  "image": "https://example.com/pizza-margarita.jpg",
  "price": 25000,
  "category": "pizza",
  "available": true
}
```

### Categorías Disponibles

- `pizza` - Pizzas
- `bebida` - Bebidas
- `postre` - Postres
- `entrada` - Entradas

## 🗄️ Modelo de Datos

### Product Schema

```javascript
{
  name: String (requerido),
  description: String (requerido),
  image: String (requerido),
  price: Number (requerido),
  category: String (requerido, enum: ['pizza', 'bebida', 'postre', 'entrada']),
  available: Boolean (default: true)
}
```

## 🔐 MongoDB Atlas Setup

1. Crear una cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crear un nuevo cluster (tier gratuito disponible)
3. Crear un usuario de base de datos:
   - Database Access → Add New Database User
   - Guardar usuario y contraseña
4. Configurar acceso de red:
   - Network Access → Add IP Address
   - Permitir acceso desde cualquier lugar: `0.0.0.0/0` (solo para desarrollo)
5. Obtener connection string:
   - Clusters → Connect → Connect your application
   - Copiar el connection string
   - Reemplazar `<password>` con tu contraseña
   - Reemplazar `<database>` con `jjpizza`

## 📦 Scripts Disponibles

- `npm start` - Inicia el servidor en modo producción
- `npm run dev` - Inicia el servidor en modo desarrollo con hot-reload
- `npm run seed` - Puebla la base de datos con productos de ejemplo

## 🚀 Despliegue

### Render

1. Crear cuenta en [Render](https://render.com)
2. Nuevo Web Service → Conectar repositorio de GitHub
3. Configurar:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Variables de entorno:
   - `MONGODB_URI`: Tu connection string de MongoDB Atlas
   - `PORT`: 5000 (o el que asigne Render)
5. Deploy

### Railway

1. Crear cuenta en [Railway](https://railway.app)
2. New Project → Deploy from GitHub repo
3. Agregar variables de entorno en Settings
4. Deploy automático

### Heroku

```bash
# Instalar Heroku CLI
heroku login
heroku create jj-pizza-backend

# Configurar variables de entorno
heroku config:set MONGODB_URI="tu-connection-string"

# Desplegar
git push heroku main
```

## 🔒 Seguridad

- ✅ Variables de entorno para credenciales sensibles
- ✅ CORS configurado
- ✅ `.env` excluido de git
- ⚠️ Implementar autenticación para endpoints de escritura (POST, PUT, DELETE)
- ⚠️ Validación de entrada de datos
- ⚠️ Rate limiting para prevenir abuso

## 🐛 Troubleshooting

### Error: "MongoDB connection error"
- Verificar que el connection string sea correcto
- Verificar que la IP esté permitida en MongoDB Atlas
- Verificar que el usuario y contraseña sean correctos

### Error: "Port already in use"
- Cambiar el puerto en `.env`
- O detener el proceso que usa el puerto 5000

### Error: "Cannot find module"
- Ejecutar `npm install` nuevamente
- Verificar que `node_modules` exista

## 📝 Licencia

MIT

## 👨‍💻 Autor

Pizzería JJ

## 🔗 Enlaces

- [Frontend Repository](https://github.com/TU_USUARIO/jj-pizza-frontend)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [Express Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
