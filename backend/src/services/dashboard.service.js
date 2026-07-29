import DashboardRepository from "../repositories/dashboard.repository.js";

class DashboardService {
    async getDashboard() {
        // Fecha de hoy (sin hora)
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);

        // Ejecutar todas las consultas en paralelo
        const [
            clientes,
            profesionales,
            tratamientos,
            turnosHoy,
            proximosTurnos
        ] = await Promise.all([
            DashboardRepository.countClientes(),
            DashboardRepository.countProfesionales(),
            DashboardRepository.countTratamientos(),
            DashboardRepository.countTurnosHoy(hoy),
            DashboardRepository.getProximosTurnos()
        ]);

        // Formatear los próximos turnos
        const turnos = proximosTurnos.map(turno => ({
            id: turno._id,
            horaInicio: turno.horaInicio,
            horaFin: turno.horaFin,
            cliente: `${turno.clienteId.nombre} ${turno.clienteId.apellido}`,
            tratamiento: turno.tratamientoId.nombre,
            profesional: `${turno.profesionalId.userId.nombre} ${turno.profesionalId.userId.apellido}`,
            estado: turno.estado
        }));

        // Respuesta para el frontend
        return {
        estadisticas: {
            clientes,
            profesionales,
            tratamientos,
            turnosHoy
        },
        proximosTurnos: turnos
        };
    }
}

export default new DashboardService();