import { Router } from "express";
import clienteController from "../controllers/cliente.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const authrouter = Router();

authrouter.post(
    "/",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    clienteController.create
);

authrouter.get(
    "/",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    clienteController.findAll
);

authrouter.get(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    clienteController.findById
);

authrouter.put(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    clienteController.update
);

authrouter.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    clienteController.softDelete
);

export default authrouter;