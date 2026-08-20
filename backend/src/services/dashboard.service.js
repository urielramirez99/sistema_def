import DashboardRepository from "../repositories/dashboard.repository.js";
import ProfesionalRepository from "../repositories/profesional.repository.js";
import { ServerError } from "../utils/error.util.js";

class DashboardService {
    async getDashboard(user) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    // DASHBOARD PROFESIONAL
    if (user.rol === "profesional") {
        const profesional =
            await ProfesionalRepository.findByUserId(user._id);
        if (!profesional) {
            throw new ServerError(
                "No se encontró el perfil profesional",
                404
            );
        }
        const profesionalId = profesional._id;
        const [
            clientes,
            turnosHoy,
            pendientes,
            confirmados,
            cancelados,
            proximosTurnos
        ] = await Promise.all([
            DashboardRepository.countClientesProfesional(
                profesionalId
            ),
            DashboardRepository.countTurnosProfesionalHoy(
                profesionalId,
                hoy
            ),
            DashboardRepository.countTurnosProfesionalPendientes(
                profesionalId
            ),
            DashboardRepository.countTurnosProfesionalConfirmados(
                profesionalId
            ),
            DashboardRepository.countTurnosProfesionalCancelados(
                profesionalId
            ),
            DashboardRepository.getProximosTurnosProfesional(
                profesionalId
            )
        ]);
        const turnos = proximosTurnos.map(turno => ({
            id: turno._id,
            fecha: turno.fecha,
            horaInicio: turno.horaInicio,
            horaFin: turno.horaFin,
            cliente:
                `${turno.clienteId.nombre} ${turno.clienteId.apellido}`,
            tratamiento:
                turno.tratamientoId.nombre,
            estado:
                turno.estado
        }));
        return {
            rol: "profesional",
            estadisticas: {
                clientes,
                turnosHoy,
                pendientes,
                confirmados,
                cancelados,
                tratamientos:
                    profesional.especialidades?.length || 0
            },
            resumenTurnosHoy: {
                pendientes,
                confirmados,
                cancelados,
                total:
                    pendientes +
                    confirmados +
                    cancelados
            },
            proximosTurnos: turnos
        };
    }
    // DASHBOARD ADMIN / RECEPCIONISTA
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
    const turnos = proximosTurnos.map(turno => ({
        id: turno._id,
        fecha: turno.fecha,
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
        rol: user.rol,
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