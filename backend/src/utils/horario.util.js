import { convertirHoraAMinutos } from "./time.util.js";

// Devuelve el horario laboral correspondiente al día
export function obtenerHorarioDelDia(horarios, diaSemana) {
    return horarios.find(
        horario => horario.diaSemana === diaSemana
    );
}

// Verifica si un horario está dentro de la jornada laboral
export function estaDentroDelHorarioLaboral(
    horaInicio,
    horaFin,
    horarioLaboral
) {
    return (
        convertirHoraAMinutos(horaInicio) >=
            convertirHoraAMinutos(horarioLaboral.horaInicio) &&
        convertirHoraAMinutos(horaFin) <=
            convertirHoraAMinutos(horarioLaboral.horaFin)
    );
}