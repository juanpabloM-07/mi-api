// Express para construir el servidor web
const express = require('express');
// CORS para permitir peticiones desde otros dominios (frontend)
const cors = require('cors');
// dotenv para gestionar variables de entorno (como claves secretas o puertos)
const dotenv = require('dotenv');
// Importa la función de conexión a la base de datos definida en tu configuración
const connectDB = require('./Config/db');
// Importa las rutas específicas para el recurso de usuarios
const userRoutes = require('./Routes/user.routes');

// Carga las variables del archivo .env en process.env
dotenv.config();
// Ejecuta la conexión a MongoDB
connectDB();

// Instancia la aplicación de Express
const app = express();

// --- Middleware ---
// CORS para que tu API pueda ser consultada por aplicaciones externas
app.use(cors());
// Express entiende los datos que llegan en formato JSON (necesario para POST/PUT)
app.use(express.json());

// --- Rutas ---
// Conecta las rutas de usuario y les asigna un prefijo (todas empezarán por /api/users)
app.use('/api/users', userRoutes);

// Define el puerto desde las variables de entorno o usa el 5000 por defecto
const PORT = process.env.PORT || 5000;

// Inicia el servidor, imprimiendo un mensaje de confirmación
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));