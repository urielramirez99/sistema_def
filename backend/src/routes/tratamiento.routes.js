import { Router } from "express";
import tratamientoController from "../controllers/tratamiento.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const authrouter = Router();

authrouter.post(
    "/",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    tratamientoController.create
);

authrouter.get(
    "/",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    tratamientoController.findAll
);

authrouter.get(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    tratamientoController.findById
);

authrouter.put(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    tratamientoController.update
);

authrouter.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    tratamientoController.softDelete
);

export default authrouter;