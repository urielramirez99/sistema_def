import { Router } from "express";
import turnoController from "../controllers/turno.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const authrouter = Router();

// Crear turno
authrouter.post(
    "/",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    turnoController.create
);

// Obtener todos
authrouter.get(
    "/",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista", "prefesional"]),
    turnoController.findAll
);

// Obtener por fecha
authrouter.get(
    "/fecha/:fecha",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista", "profesional"]),
    turnoController.findByFecha
);

// Obtener por profesional
authrouter.get(
    "/profesional/:profesionalId",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista", "profesional"]),
    turnoController.findByProfesional
);

// Obtener por cliente
authrouter.get(
    "/cliente/:clienteId",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    turnoController.findByCliente
);

// Horarios disponibles
authrouter.get(
    "/horarios-disponibles",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista","profesional"]),
    turnoController.getHorariosDisponibles
);

// Obtener uno
authrouter.get(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista", "profesional"]),
    turnoController.findById
);

// Actualizar
authrouter.put(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    turnoController.update
);

// Cambiar estado
authrouter.patch(
    "/:id/estado",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    turnoController.updateEstado
);

// Eliminar
authrouter.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    turnoController.softDelete
);

export default authrouter;