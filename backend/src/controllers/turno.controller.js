import turnoService from "../services/turno.service.js";

class TurnoController {

    async create(req, res, next) {
        try {
            const turno = await turnoService.create(
                req.body,
                req.user.id
            );

            return res.status(201).json({
                ok: true,
                message: "Turno creado correctamente",
                payload: turno
            });
        } catch (error) {
            next(error);
        }
    }

    async findAll(req, res, next) {
        try {
            const turnos = await turnoService.findAll();

            return res.status(200).json({
                ok: true,
                payload: turnos
            });
        } catch (error) {
            next(error);
        }
    }

    async findById(req, res, next) {
        try {
            const { id } = req.params;

            const turno = await turnoService.findById(id);

            return res.status(200).json({
                ok: true,
                payload: turno
            });
        } catch (error) {
            next(error);
        }
    }

    async findByFecha(req, res, next) {
        try {
            const { fecha } = req.params;

            const turnos =
                await turnoService.findByFecha(fecha);

            return res.status(200).json({
                ok: true,
                payload: turnos
            });
        } catch (error) {
            next(error);
        }
    }

    async getHorariosDisponibles(req, res, next) {
    try {
        const horarios =
            await turnoService.getHorariosDisponibles({
                profesionalId: req.query.profesionalId,
                tratamientoId: req.query.tratamientoId,
                fecha: req.query.fecha
            });

        return res.status(200).json({
            ok: true,
            payload: horarios
        });

    } catch (error) {
        next(error);
    }
    }

    async findByProfesional(req, res, next) {
        try {
            const { profesionalId } = req.params;

            const turnos =
                await turnoService.findByProfesional(profesionalId);

            return res.status(200).json({
                ok: true,
                payload: turnos
            });
        } catch (error) {
            next(error);
        }
    }

    async findByCliente(req, res, next) {
        try {
            const { clienteId } = req.params;

            const turnos =
                await turnoService.findByCliente(clienteId);

            return res.status(200).json({
                ok: true,
                payload: turnos
            });
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params;

            const turno = await turnoService.update(
                id,
                req.body
            );

            return res.status(200).json({
                ok: true,
                message: "Turno actualizado correctamente",
                payload: turno
            });
        } catch (error) {
            next(error);
        }
    }

    async updateEstado(req, res, next) {
        try {
            const { id } = req.params;

            const turno =
                await turnoService.updateEstado(
                    id,
                    req.body.estado
                );

            return res.status(200).json({
                ok: true,
                message: "Estado actualizado correctamente",
                payload: turno
            });
        } catch (error) {
            next(error);
        }
    }

    async softDelete(req, res, next) {
        try {
            const { id } = req.params;

            const turno =
                await turnoService.softDelete(id);

            return res.status(200).json({
                ok: true,
                message: "Turno eliminado correctamente",
                payload: turno
            });
        } catch (error) {
            next(error);
        }
    }

    
}

export default new TurnoController();