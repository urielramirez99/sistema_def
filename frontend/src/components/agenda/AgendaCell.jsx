import AgendaTurnoCard from "./AgendaTurnoCard";

function AgendaCell({
    hora,
    turnos
}) {
    const turno = turnos.find(
        t => t.horaInicio === hora
    );
    return (
        <div className="h-20 border-b p-1">
            {turno && (
                <AgendaTurnoCard
                    turno={turno}
                />
            )}
        </div>
    );
}

export default AgendaCell;