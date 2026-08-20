import jwt from "jsonwebtoken";
import ENVIROMENT from "../config/enviroment.js";
import UserRepository from "../repositories/user.repositories.js";
import { ServerError } from "../utils/error.util.js";

const authMiddleware = async (req, res, next) => {
    try {
        const authorizationHeader = req.headers.authorization;
        if (!authorizationHeader) {
            throw new ServerError(
                "Token de autenticación requerido",
                401
            );
        }
        const [type, token] = authorizationHeader.split(" ");
        if (type !== "Bearer" || !token) {
            throw new ServerError(
                "Formato de autorización inválido",
                401
            );
        }
        const payload = jwt.verify(
            token,
            ENVIROMENT.JWT_SECRET
        );
        if (!payload.id) {
            throw new ServerError(
                "Token inválido",
                401
            );
        }
        const user = await UserRepository.findById(
            payload.id
        );
        if (!user) {
            throw new ServerError(
                "Usuario no encontrado",
                401
            );
        }
        if (user.activo === false) {
            throw new ServerError(
                "Usuario inactivo",
                401
            );
        }
        req.user = user;
        next();
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            return next(
                new ServerError(
                    "La sesión ha expirado",
                    401
                )
            );
        }
        if (error instanceof jwt.JsonWebTokenError) {
            return next(
                new ServerError(
                    "Token inválido",
                    401
                )
            );
        }
        next(error);
    }
};

export default authMiddleware;