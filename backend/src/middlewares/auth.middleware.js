import jwt from "jsonwebtoken";
import ENVIROMENT from "../config/enviroment.js";
import UserRepository from "../repositories/user.repositories.js";
import { ServerError } from "../utils/error.util.js";

const authMiddleware = async (req, res, next) => {
    try {

        // Obtener header
        const authorizationHeader = req.headers.authorization;

        if (!authorizationHeader) {
            throw new ServerError("No autorizado", 401);
        }

        // Obtener token
        const token = authorizationHeader.split(" ")[1];

        // Verificar JWT
        const payload = jwt.verify(
            token,
            ENVIROMENT.JWT_SECRET
        );

        // Buscar usuario
        const user = await UserRepository.findById(payload.id);

        if (!user) {
            throw new ServerError("Usuario no encontrado", 401);
        }

        // Guardar usuario en la request
        req.user = user;

        next();

    } catch (error) {

        if (error instanceof jwt.TokenExpiredError) {
            return next(new ServerError("Token expirado", 401));
        }

        if (error instanceof jwt.JsonWebTokenError) {
            return next(new ServerError("Token inválido", 401));
        }

        next(error);
    }
};

export default authMiddleware;