const authMiddleware = (req, res, next) => {
    const token = req.headers.autorization;

    if (token !== 'mi_token_secreto') {
        return res.status(401).json({ message: 'No autorizado'})
    }

    next();
};

module.exports = authMiddleware;