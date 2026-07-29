import {
    Clock,
    User,
    Scissors,
    CalendarClock
} from "lucide-react";

function AgendaTurnoCard({
    turno,
    onActualizarEstado
}) {
    const estadoColor = {
        pendiente: "bg-yellow-100 text-yellow-700 border-yellow-300",
        confirmado: "bg-green-100 text-green-700 border-green-300",
        cancelado: "bg-red-100 text-red-700 border-red-300",
        realizado: "bg-blue-100 text-blue-700 border-blue-300",
    };
    return (
        <div className="border rounded-xl p-4 shadow-sm bg-white hover:shadow-md transition">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-semibold text-lg">
                        {turno.clienteId.nombre} {turno.clienteId.apellido}
                    </h3>
                    <p className="text-gray-500 flex items-center gap-2 mt-1">
                        <Scissors size={16}/>
                        {turno.tratamientoId.nombre}
                    </p>
                </div>
                <span
                    className={`px-3 py-1 rounded-full text-sm border ${
                        estadoColor[turno.estado]
                    }`}
                >
                    {turno.estado}
                </span>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                    <Clock size={16}/>
                    {turno.horaInicio} - {turno.horaFin}
                </div>
                <div className="flex items-center gap-2">
                    <CalendarClock size={16}/>
                    {turno.tratamientoId.duracionMinutos} min
                </div>
                <div className="flex items-center gap-2 col-span-2">
                    <User size={16}/>
                    {turno.profesionalId.userId.nombre}{" "}
                    {turno.profesionalId.userId.apellido}
                </div>
            </div>

            <div className="flex gap-2 mt-5">
                <button
                    className="flex-1 rounded-lg bg-green-600 text-white py-2 hover:bg-green-700 transition"
                    onClick={() =>
                        onActualizarEstado(
                            turno._id,
                            "confirmado"
                        )
                    }
                >
                    Confirmar
                </button>
                <button
                    className="flex-1 rounded-lg bg-red-600 text-white py-2 hover:bg-red-700 transition"
                    onClick={() =>
                        onActualizarEstado(
                            turno._id,
                            "cancelado"
                        )
                    }
                >
                    Cancelar
                </button>
            </div>
        </div>
    );
}

export default AgendaTurnoCard;