import {
    Clock,
    UserRound,
    CheckCircle,
    Clock3,
    XCircle
} from "lucide-react";

function AppointmentItem({ turno }) {
    const estadoConfig = {
        pendiente: {
            label: "Pendiente",
            className: "bg-yellow-100 text-yellow-700",
            icon: Clock3
        },
        confirmado: {
            label: "Confirmado",
            className: "bg-green-100 text-green-700",
            icon: CheckCircle
        },
        cancelado: {
            label: "Cancelado",
            className: "bg-red-100 text-red-700",
            icon: XCircle
        }
    };
    const estado = estadoConfig[turno.estado] || estadoConfig.pendiente;
    const EstadoIcon = estado.icon;

    return (

        <div className="flex flex-col gap-4 border-b py-5 last:border-none md:flex-row md:items-center md:justify-between">
            <div>
                <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-gray-900">
                        {turno.cliente}
                    </h3>
                    <span
                        className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${estado.className}`}
                    >
                        <EstadoIcon className="w-3.5 h-3.5" />
                        {estado.label}
                    </span>
                </div>

                <p className="mt-1 text-sm text-gray-500">
                    {turno.tratamiento}
                </p>

                <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                    <UserRound className="h-4 w-4" />
                    {turno.profesional}
                </div>

            </div>

            <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <Clock className="h-4 w-4 text-blue-600" />
                <span>
                    {turno.horaInicio} - {turno.horaFin}
                </span>
            </div>

        </div>
    );
}

export default AppointmentItem;