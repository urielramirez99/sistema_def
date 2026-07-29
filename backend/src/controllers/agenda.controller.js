import agendaService from "../services/agenda.service.js";

class AgendaController {

    // Agenda diaria
    async getAgendaDiaria(req, res, next) {
        try {
            const { fecha } = req.params;
            const agenda = await agendaService.getAgendaDiaria(fecha);
            return res.status(200).json({
                ok: true,
                payload: agenda
            });
        } catch (error) {
            next(error);
        }
    }

    // Agenda semanal
    async getAgendaSemanal(req, res, next) {
        try {
            const { fechaInicio } = req.params;
            const agenda = await agendaService.getAgendaSemanal(fechaInicio);
            return res.status(200).json({
                ok: true,
                payload: agenda
            });
        } catch (error) {
            next(error);
        }
    }

    // Agenda mensual
    async getAgendaMensual(req, res, next) {
        try {
            const { año, mes } = req.params;
            const agenda = await agendaService.getAgendaMensual(año, mes);
            return res.status(200).json({
                ok: true,
                payload: agenda
            });
        } catch (error) {
            next(error);
        }
    }

    // Agenda de un profesional
    async getAgendaProfesional(req, res, next) {
        try {
            const { profesionalId, fecha } = req.params;
            const agenda = await agendaService.getAgendaProfesional(
                profesionalId,
                fecha
            );
            return res.status(200).json({
                ok: true,
                payload: agenda
            });
        } catch (error) {
            next(error);
        }
    }

    // Disponibilidad
    async getDisponibilidad(req, res, next) {
        try {
            const { profesionalId, fecha } = req.params;
            const disponibilidad = await agendaService.getDisponibilidad(
                profesionalId,
                fecha
            );
            return res.status(200).json({
                ok: true,
                payload: disponibilidad
            });
        } catch (error) {
            next(error);
        }
    }
}

export default new AgendaController();