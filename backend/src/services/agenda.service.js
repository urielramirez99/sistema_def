import ProfesionalRepository from "../repositories/profesional.repository.js";
import TurnoRepository from "../repositories/turno.repository.js";
import { ServerError } from "../utils/error.util.js";

class AgendaService {

    async getAgendaDiaria(fecha) {

        // Validar fecha
        if (isNaN(new Date(fecha).getTime())) {
            throw new ServerError("Fecha inválida", 400);
        }

        // Obtener profesionales activos
        const profesionales = await ProfesionalRepository.findAll();
        const agenda = [];

        // Recorrer profesionales
        for (const profesional of profesionales) {
            // Buscar turnos del profesional para esa fecha
            const turnos = await TurnoRepository.findByProfesionalYFecha(
                profesional._id,
                fecha
            );

            // Ordenar por hora de inicio
            turnos.sort((a, b) =>
                a.horaInicio.localeCompare(b.horaInicio)
            );
            agenda.push({
                profesional: {
                id: profesional._id,
                nombre: `${profesional.userId.nombre} ${profesional.userId.apellido}`,
                color: profesional.colorCalendario
                },
                turnos
            });
        }
        return {
            fecha,
            agenda
        };
    }

    // Agenda semanal
    async getAgendaSemanal(fechaInicio) {
        const inicio = new Date(fechaInicio);
        if (isNaN(inicio.getTime())) {
            throw new ServerError("Fecha inválida", 400);
        }
        const semana = [];
        for (let i = 0; i < 7; i++) {
            const fecha = new Date(inicio);
            fecha.setDate(inicio.getDate() + i);
            const agenda = await this.getAgendaDiaria(
                fecha.toISOString().split("T")[0]
            );
            semana.push(agenda);
        }
        return semana;
    }

    // Agenda mensual
    async getAgendaMensual(año, mes) {
        const primerDia = new Date(año, mes - 1, 1);
        const ultimoDia = new Date(año, mes, 0);
        const agenda = [];
        for (
            let fecha = new Date(primerDia);
            fecha <= ultimoDia;
            fecha.setDate(fecha.getDate() + 1)
        ) {
            agenda.push(
                await this.getAgendaDiaria(
                    fecha.toISOString().split("T")[0]
                )
            );
        }
        return agenda;
    }

    // Agenda de un profesional
    async getAgendaProfesional(profesionalId, fecha) {
        const profesional = await ProfesionalRepository.findById(
            profesionalId
        );
        if (!profesional) {
            throw new ServerError(
                "Profesional no encontrado",
                404
            );
        }
        const turnos =
            await TurnoRepository.findByProfesionalYFecha(
                profesionalId,
                fecha
            );
        turnos.sort((a, b) =>
            a.horaInicio.localeCompare(b.horaInicio)
        );
        return {
            profesional,
            fecha,
            turnos
        };
    }

    // Horarios disponibles
    async getDisponibilidad(profesionalId, fecha) {
        return await TurnoRepository.findByProfesionalYFecha(
            profesionalId,
            fecha
        );
    }

}

export default new AgendaService();


