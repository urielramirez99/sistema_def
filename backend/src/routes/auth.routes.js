import express from "express"
import authController from "../controllers/auth.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const authRouter = express.Router()

authRouter.post("/register", authController.register )
authRouter.post("/login", authController.login);

authRouter.get("/profile", authMiddleware, (req, res) => {
    res.json({
        ok: true,
        payload: req.user
    })
})

/* router.post(
    "/clientes",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista"]),
    clienteController.create
);  */


export default authRouter