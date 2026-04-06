// Importa la librería mongoose para interactuar con MongoDB
const mongoose = require('mongoose');

// Define una función asíncrona para gestionar la conexión a la base de datos
const connectDB = async () => {
    try {
        // Intenta conectar usando la URI almacenada en las variables de entorno
        await mongoose.connect(process.env.MONGO_URI);
        // Si la conexión es exitosa, imprime un mensaje de confirmación
        console.log("MongoDB Conectado");
    } catch (error) {
        // Si ocurre un error, lo imprime en la consola
        console.error("Error concentado MongoDB:", error);
        // Finaliza el proceso de la aplicación con un código de salida de fallo (1)
        process.exit(1);
    }
};

// Exporta la función para que pueda ser utilizada en otros archivos (como server.js)
module.exports = connectDB;