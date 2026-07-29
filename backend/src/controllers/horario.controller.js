import horarioService from "../services/horario.service.js";

class HorarioController {

    async create(req, res, next) {
        try {
            const horarioData = req.body;
            const nuevoHorario = await horarioService.create(horarioData);
            return res.status(201).json({
                ok: true,
                message: "Horario creado correctamente",
                payload: nuevoHorario
            });
        } catch (error) {
            next(error);
        }
    }

    async findAll(req, res, next) {
        try {
            const horarios = await horarioService.findAll();
            return res.status(200).json({
                ok: true,
                payload: horarios
            });
        } catch (error) {
            next(error);
        }
    }

    async findById(req, res, next) {
        try {
            const { id } = req.params;
            const horario = await horarioService.findById(id);
            return res.status(200).json({
                ok: true,
                payload: horario
            });
        } catch (error) {
            next(error);
        }
    }

    async findByProfesional(req, res, next) {
        try {
            const { profesionalId } = req.params;
            const horarios = await horarioService.findByProfesional(profesionalId);
            return res.status(200).json({
                ok: true,
                payload: horarios
            });
        } catch (error) {
            next(error);
        }
    }

    async toggle(req, res, next) {
    try {
        const horario =
            await horarioService.toggle(
                req.params.id
            );
        return res.status(200).json({
            ok: true,
            payload: horario,
        });
    } catch (error) {
        next(error);
    }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params;
            const horarioActualizado = await horarioService.update(
                id,
                req.body
            );
            return res.status(200).json({
                ok: true,
                message: "Horario actualizado correctamente",
                payload: horarioActualizado
            });
        } catch (error) {
            next(error);
        }
    }

    async softDelete(req, res, next) {
        try {
            const { id } = req.params;
            await horarioService.softDelete(id);
            return res.status(200).json({
                ok: true,
                message: "Horario eliminado correctamente"
            });
        } catch (error) {
            next(error);
        }
    }

}

export default new HorarioController();