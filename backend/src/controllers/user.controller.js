import UserService from "../services/user.service.js";


class UserController {

    async create(req, res, next) {
            try {
                const usuario = await UserService.create(req.body);
    
                res.status(201).json({
                    ok: true,
                    payload: usuario
                });
    
            } catch (error) {
                next(error);
            }
        }
    
        async findAll(req, res, next) {
            try {
                const usuarios = await UserService.findAll();
    
                res.status(200).json({
                    ok: true,
                    payload: usuarios
                });
    
            } catch (error) {
                next(error);
            }
        }
    
        async findById(req, res, next) {
            try {
                const usuario = await UserService.findById(req.params.id);
    
                res.status(200).json({
                    ok: true,
                    payload: usuario
                });
    
            } catch (error) {
                next(error);
            }
        }
    
        async update(req, res, next) {
            try {
                const usuario = await UserService.update(
                    req.params.id,
                    req.body
                );
    
                res.status(200).json({
                    ok: true,
                    payload: usuario
                });
    
            } catch (error) {
                next(error);
            }
        }
    
        async softDelete(req, res, next) {
            try {
                const usuario = await UserService.softDelete(
                    req.params.id
                );
    
                res.status(200).json({
                    ok: true,
                    payload: usuario
                });
    
            } catch (error) {
                next(error);
            }
        }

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