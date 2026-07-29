import UserService from "../services/user.service.js";


class UserController {
    async getProfesionalesDisponibles(req, res, next) {
    try {
        const usuarios =
            await UserService.getProfesionalesDisponibles();
        res.status(200).json({
            ok: true,
            payload: usuarios,
        });
    } catch (error) {
        next(error);
    }
}
}

export default new UserController()