export const DIAS_SEMANA = [
    "Domingo",
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
];

export function getNombreDia(dia) {
    return DIAS_SEMANA[dia] || "-";
}