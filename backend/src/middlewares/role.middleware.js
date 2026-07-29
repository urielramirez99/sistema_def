import { ServerError } from "../utils/error.util.js";

//middleware  que verifica si el usuario auntentificado tiene permiso para acceder a una ruta
//admin, recepcionista o profesional 
const roleMiddleware = (allowedRoles) => {
    return (req, res, next) => {
        if (!allowedRoles.includes(req.user.rol)) {
            return next(
                new ServerError("No tienes permisos para realizar esta acción", 403)
            );
        }
        next();
    };
};

export default roleMiddleware;