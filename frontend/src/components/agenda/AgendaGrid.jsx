import AgendaHeader from "./AgendaHeader";
import AgendaHourColumn from "./AgendaHourColumn";
import AgendaColumn from "./AgendaColumn";

function AgendaGrid({
    agenda,
    loading,
    onActualizarEstado
}) {
    const horarios = [];
    for (let h = 9; h <= 18; h++) {
        horarios.push(`${String(h).padStart(2, "0")}:00`);
        if (h !== 18) {
            horarios.push(`${String(h).padStart(2, "0")}:30`);
        }
    }
    return (
        <div className="overflow-auto rounded-xl bg-white shadow">
            <AgendaHeader agenda={agenda} />
            <div className="flex">
                <AgendaHourColumn horarios={horarios} />
                {agenda.map((profesional) => (
                    <AgendaColumn
                        key={profesional.profesional.id}
                        profesional={profesional}
                        horarios={horarios}
                        onActualizarEstado={onActualizarEstado}
                    />
                ))}
            </div>
        </div>
    );
}

export default AgendaGrid;