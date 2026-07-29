import AgendaTurnoCard from "./AgendaTurnoCard";

function AgendaTimeline({
    turnos,
    loading,
    onActualizarEstado
}) {

    if (loading) {
        return <p>Cargando agenda...</p>;
    }

    if (turnos.length === 0) {
        return (
            <div className="bg-white rounded-xl p-10 text-center text-gray-500">
                No hay turnos para este día.
            </div>
        );
    }

    return (
        <div className="space-y-4">

            {turnos.map(turno => (
                <AgendaTurnoCard
                    key={turno._id}
                    turno={turno}
                    onActualizarEstado={onActualizarEstado}
                />
            ))}

        </div>
    );
}

export default AgendaTimeline;