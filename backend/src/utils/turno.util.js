import {
    convertirHoraAMinutos,
    convertirMinutosAHora,
    sumarMinutos
} from "./time.util.js";

// Verifica si dos turnos se superponen
export function seSuperpone(
    horaInicio,
    horaFin,
    turnoExistente
) {
    return (
        convertirHoraAMinutos(horaInicio) <
            convertirHoraAMinutos(turnoExistente.horaFin) &&
        convertirHoraAMinutos(horaFin) >
            convertirHoraAMinutos(turnoExistente.horaInicio)
    );
}

// Devuelve true si el horario está libre
export function horarioDisponible(
    horaInicio,
    horaFin,
    turnos
) {
    for (const turno of turnos) {
        if (seSuperpone(horaInicio, horaFin, turno)) {
            return false;
        }
    }
    return true;
}

// Genera todos los horarios disponibles
export function generarHorariosDisponibles(
    horarioLaboral,
    duracionMinutos,
    turnosExistentes
) {
    const disponibles = [];
    let minutosActuales =
        convertirHoraAMinutos(horarioLaboral.horaInicio);
    const minutosFinJornada =
        convertirHoraAMinutos(horarioLaboral.horaFin);
    while (true) {
        const horaInicio =
            convertirMinutosAHora(minutosActuales);
        const horaFin =
            sumarMinutos(horaInicio, duracionMinutos);
        if (
            convertirHoraAMinutos(horaFin) >
            minutosFinJornada
        ) {
            break;
        }
        if (
            horarioDisponible(
                horaInicio,
                horaFin,
                turnosExistentes
            )
        ) {
            disponibles.push({
                horaInicio,
                horaFin
            });
        }
        minutosActuales += duracionMinutos;
    }
    return disponibles;
}