// Importa el modelo de Usuario definido en la carpeta de modelos
const User = require('../Models/user.model');

// Obtener todos los usuarios (Read)
const getUsers = async (req, res) => {
    try {
        // Busca todos los documentos en la colección de usuarios
        const users = await User.find();
        // Responde con el arreglo de usuarios en formato JSON
        res.json(users);
    } catch (error) {
        // En caso de error de servidor, responde con código 500 y el mensaje de error
        res.status(500).json({ message: error.message });
    }
};

// Crear un nuevo usuario (Create)
const createUser = async (req, res) => {
    // Extrae los datos necesarios del cuerpo de la petición (request body)
    const { name, email } = req.body;
    try {
        // Instancia un nuevo objeto del modelo User con los datos recibidos
        const newUser = new User({ name, email });
        // Guarda el nuevo documento en la base de datos de forma asíncrona
        await newUser.save();
        // Responde con el usuario creado y un código 201 (Created)
        res.status(201).json(newUser);
    } catch (error) {
        // Si hay un error de validación o datos faltantes, responde con código 400
        res.status(400).json({ message: error.message });
    }
};

// Actualizar un usuario existente (Update)
const updateUser = async (req, res) => {
    // Extrae el ID de los parámetros de la URL y los nuevos datos del cuerpo
    const { id } = req.params;
    const { name, email } = req.body;

    try {
        // Busca por ID y actualiza. { new: true } devuelve el objeto ya modificado
        const updatedUser = await User.findByIdAndUpdate(
            id,
            { name, email },
            { new: true }
        );

        // Si el método no encuentra al usuario, devuelve un error 404
        if (!updatedUser) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        // Responde con el usuario actualizado
        res.json(updatedUser);
    } catch (error) {
        // Error de sintaxis en el ID o en los datos
        res.status(400).json({ message: error.message });
    }
};

// Eliminar un usuario (Delete)
const deleteUser = async (req, res) => {
    // Extrae el ID de los parámetros de la ruta
    const { id } = req.params;

    try {
        // Busca el documento por su ID y lo remueve de la colección
        const deletedUser = await User.findByIdAndDelete(id);

        // Si no se encuentra el ID, retorna mensaje de no encontrado
        if (!deletedUser) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        // Confirma la eliminación exitosa
        res.json({ message: 'Usuario eliminado correctamente' });
    } catch (error) {
        // Maneja errores de petición incorrecta
        res.status(400).json({ message: error.message });
    }
};

// Obtener un usuario por ID (Read One)
const getUserById = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findById(id);

        if (!user) {
            return res.status(404).json({ message: 'Usuario no encontrado' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Exporta todas las funciones para que puedan ser vinculadas a las rutas (routes)
module.exports = {
    getUsers,
    createUser,
    updateUser,
    deleteUser,
    getUserById
};