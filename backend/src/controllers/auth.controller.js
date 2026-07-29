import authService from "../services/auth.service.js";

class AuthController {
    async register(req, res, next) {
    try {
        const userData = req.body;

        const newUser = await authService.register(userData);

        return res.status(201).json({
            ok: true,
            message: "Usuario registrado correctamente",
            payload: newUser
        });

    } catch (error) {
        next(error);
    }
    }

    async login(req, res, next) {
    try {
        const { email, password } = req.body;
        const result = await authService.login(email, password);
        return res.status(200).json({
            ok: true,
            message: "Login exitoso",
            payload: result
        });
    } catch (error) {
        next(error);
    }
    }
}

export default new AuthController();