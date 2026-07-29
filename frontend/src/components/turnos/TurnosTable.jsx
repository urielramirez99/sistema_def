import DataTable from "@/components/common/DataTable";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { formatDate } from "../../utils/date.js";

function TurnosTable({
    turnos,
    onView,
    onEdit,
    onDelete,
}) {

    const columns = [
        {
            key: "cliente",
            label: "Cliente",
            render: turno =>
                `${turno.clienteId?.nombre ?? ""} ${turno.clienteId?.apellido ?? ""}`,
        },
        {
            key: "profesional",
            label: "Profesional",
            render: turno =>
                `${turno.profesionalId?.userId?.nombre ?? ""} ${turno.profesionalId?.userId?.apellido ?? ""}`,
        },
        {
            key: "tratamiento",
            label: "Tratamiento",
            render: turno =>
                turno.tratamientoId?.nombre ?? "-",
        },
        {
            key: "fecha",
            label: "Fecha",
            render: turno => formatDate(turno.fecha),
        },
        {
            key: "horaInicio",
            label: "Hora",
            render: turno =>
                `${turno.horaInicio} - ${turno.horaFin}`,
        },
        {
            key: "estado",
            label: "Estado",
            render: turno => {

                const colors = {
                    pendiente: "bg-yellow-100 text-yellow-700",
                    confirmado: "bg-green-100 text-green-700",
                    realizado: "bg-blue-100 text-blue-700",
                    cancelado: "bg-red-100 text-red-700",
                };

                return (
                    <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                            colors[turno.estado] ??
                            "bg-gray-100 text-gray-700"
                        }`}
                    >
                        {turno.estado}
                    </span>
                );
            },
        },
    ];

    const actions = [
        {
            label: "Ver",
            icon: Eye,
            className: "w-5 h-5 text-blue-600",
            onClick: onView,
        },
        {
            label: "Editar",
            icon: Pencil,
            className: "w-5 h-5 text-green-600",
            onClick: onEdit,
        },
        {
            label: "Eliminar",
            icon: Trash2,
            className: "w-5 h-5 text-red-600",
            onClick: onDelete,
        },
    ];

    return (
        <DataTable
            columns={columns}
            data={turnos}
            actions={actions}
        />
    );
}

export default TurnosTable;