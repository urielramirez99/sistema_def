import { Router } from "express";
import profesionalController from "../controllers/profesional.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const authrouter = Router();

authrouter.post(
    "/",
    authMiddleware,
    roleMiddleware(["admin"]),
    profesionalController.create
);

authrouter.get(
    "/",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    profesionalController.findAll
);

authrouter.get(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista", "profesional"]),
    profesionalController.findById
);

authrouter.put(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    profesionalController.update
);

authrouter.delete(
    "/:id",
    authMiddleware,
    roleMiddleware(["admin"]),
    profesionalController.softDelete
);

export default authrouter;