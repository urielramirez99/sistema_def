import DashboardRepository from "../repositories/dashboard.repository.js";

class DashboardService {

    async getDashboard() {
    // Fecha de hoy
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const [
        clientes,
        profesionales,
        tratamientos,
        turnosHoy,
        proximosTurnos,
        resumenTurnosHoy
    ] = await Promise.all([
        DashboardRepository.countClientes(),
        DashboardRepository.countProfesionales(),
        DashboardRepository.countTratamientos(),
        DashboardRepository.countTurnosHoy(hoy),
        DashboardRepository.getProximosTurnos(),
        DashboardRepository.getResumenTurnosHoy(hoy)
    ]);
    // Formatear próximos turnos
    const turnos = proximosTurnos.map(turno => ({
        id: turno._id,
        horaInicio: turno.horaInicio,
        horaFin: turno.horaFin,
        cliente:
            `${turno.clienteId.nombre} ${turno.clienteId.apellido}`,
        tratamiento:
            turno.tratamientoId.nombre,
        profesional:
            `${turno.profesionalId.userId.nombre} ${turno.profesionalId.userId.apellido}`,
        estado: turno.estado
    }));
    return {
        estadisticas: {
            clientes,
            profesionales,
            tratamientos,
            turnosHoy,
            pendientes: resumenTurnosHoy.pendientes,
            confirmados: resumenTurnosHoy.confirmados,
            cancelados: resumenTurnosHoy.cancelados
        },
        resumenTurnosHoy,
        proximosTurnos: turnos
    };
    }
    }

export default new DashboardService();