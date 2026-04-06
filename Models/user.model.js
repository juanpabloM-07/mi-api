// Importa la librería mongoose para definir la estructura de los datos
const mongoose = require('mongoose');

// Define el esquema (la "plantilla") para los documentos de usuario
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true }
}, {
    // Crea automáticamente los campos 'createdAt' y 'updatedAt'
    timestamps: true
});

// Crea y exporta el modelo 'User' basado en el esquema anterior. Para hacer consultas
module.exports = mongoose.model('User', userSchema);