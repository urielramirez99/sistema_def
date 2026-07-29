// Convierte "09:30" -> 570
export function convertirHoraAMinutos(hora) {
    const [horas, minutos] = hora.split(":").map(Number);
    return horas * 60 + minutos;
}

// Convierte 570 -> "09:30"
export function convertirMinutosAHora(minutosTotales) {
    const horas = Math.floor(minutosTotales / 60);
    const minutos = minutosTotales % 60;

    return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}`;
}

// Suma minutos a una hora
// "09:00" + 60 = "10:00"
export function sumarMinutos(hora, minutosASumar) {
    const minutos = convertirHoraAMinutos(hora);
    return convertirMinutosAHora(minutos + minutosASumar);
}