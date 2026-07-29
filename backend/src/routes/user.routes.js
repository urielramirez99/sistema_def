import { Router } from "express";

import UserController from "../controllers/user.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const authrouter = Router();

authrouter.get(
    "/profesionales-disponibles",
    authMiddleware,
    UserController.getProfesionalesDisponibles
);

export default authrouter;