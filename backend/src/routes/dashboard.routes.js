import { Router } from "express";

import authMiddleware from "../middlewares/auth.middleware.js";
import dasboardController from "../controllers/dasboard.controller.js";

const dashboardRouter = Router();

// Obtener dashboard
dashboardRouter.get(
    "/",
    authMiddleware,
    dasboardController.getDashboard
);

export default dashboardRouter;