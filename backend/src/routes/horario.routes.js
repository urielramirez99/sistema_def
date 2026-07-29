import { Router } from "express";
import horarioController from "../controllers/horario.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const authrouter = Router();

// Crear horario
authrouter.post(
    "/",
    authMiddleware,
    roleMiddleware(["admin"]),
    horarioController.create
);

// Listar todos los horarios
authrouter.get(
    "/",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    horarioController.findAll
);

// Horarios de un profesional
authrouter.get(
    "/profesional/:profesionalId",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista", "profesional"]),
    horarioController.findByProfesional
);

// Buscar horario por ID
authrouter.get(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    horarioController.findById
);

// Actualizar horario
authrouter.put(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    horarioController.update
);

authrouter.patch(
    "/:id/toggle",
    authMiddleware,
    roleMiddleware(["admin"]),
    horarioController.toggle
);

// Eliminar (soft delete)
authrouter.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    horarioController.softDelete
);

export default authrouter;