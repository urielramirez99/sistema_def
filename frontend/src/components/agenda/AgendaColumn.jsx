import AgendaTurnoCard from "./AgendaTurnoCard";

function AgendaColumn({
    profesional,
    horarios,
    onActualizarEstado
}) {
    return (
        <div className="flex-1 border-l min-w-[280px]">
            {profesional.turnos.map((turno) => (
                <AgendaTurnoCard
                    key={turno._id}
                    turno={turno}
                    onActualizarEstado={onActualizarEstado}
                />
            ))}
        </div>
    );
}

export default AgendaColumn;