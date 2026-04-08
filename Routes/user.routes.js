const express = require('express');
// Crea una instancia del enrutador de Express
const router = express.Router();

// Importa las funciones del controlador mediante desestructuración
const {
    getUsers,
    createUser,
    updateUser,
    deleteUser,
    getUserById
} = require('../Controllers/user.controller');

// Define la ruta raíz del recurso (GET /) para obtener la lista de usuarios
// Llama a la función getUsers del controlador
router.get('/', getUsers);

// Define una ruta con parámetro dinámico (GET /:id) para obtener un usuario específico por su ID
// El ':id' permite capturar el identificador desde la URL
router.get('/:id', getUserById);

// Define la ruta raíz del recurso (POST /) para enviar datos y crear un usuario
// Llama a la función createUser del controlador
router.post('/', createUser);

// Define una ruta con parámetro dinámico (PUT /:id) para actualizar un usuario específico
// El ':id' permite capturar el identificador desde la URL
router.put('/:id', updateUser);

// Define una ruta con parámetro dinámico (DELETE /:id) para borrar un usuario específico
router.delete('/:id', deleteUser);

// Exporta el enrutador para que pueda ser importado y usado en el archivo principal (app.js o server.js)
module.exports = router;