/**
 * Middleware de autenticación
 * Se ejecuta entre la petición del cliente y el controlador final.
 */
const authMiddleware = (req, res, next) => {
    // Intenta obtener el token del encabezado 'authorization' de la petición
    const token = req.headers.authorization;

    // Comprueba si el token proporcionado coincide con el secreto esperado
    if (token !== 'mi_token_secreto') {
        // Si no coincide o no existe, detiene la ejecución y devuelve un error 401 (No autorizado)
        return res.status(401).json({ message: 'No autorizado'})
    }

    // Si el token es correcto, llama a next() para pasar al siguiente middleware o controlador
    next();
};

// Exporta el middleware para que pueda ser aplicado a rutas específicas
module.exports = authMiddleware;