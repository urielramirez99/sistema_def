import { Router } from "express";

import UserController from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const authrouter = Router();

authrouter.use(authMiddleware);

// Obtener todos
authrouter.get(
    "/",
    roleMiddleware(["admin"]),
    UserController.findAll
);

// Obtener uno
authrouter.get(
    "/:id",
    roleMiddleware(["admin"]),
    UserController.findById
);

// Crear
authrouter.post(
    "/",
    roleMiddleware(["admin"]),
    UserController.create
);

// Editar
authrouter.put(
    "/:id",
    roleMiddleware(["admin"]),
    UserController.update
);

// Baja lógica
authrouter.delete(
    "/:id",
    roleMiddleware(["admin"]),
    UserController.softDelete
);

// Profesionales para selects
authrouter.get(
    "/profesionales-disponibles",
    roleMiddleware(["admin", "recepcionista"]),
    UserController.getProfesionalesDisponibles
);

export default authrouter;