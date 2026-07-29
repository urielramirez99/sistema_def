import DataTable from "@/components/common/DataTable";
import { Eye, Pencil, Trash2 } from "lucide-react";
import { getNombreDia } from "@/utils/dias";

function HorariosTable({
    horarios,
    onView,
    onEdit,
    onDelete,
    hideProfesional = false,
}) {

    const columns = [];

    if (!hideProfesional) {
        columns.push({
            key: "profesional",
            label: "Profesional",
            render: horario =>
                `${horario.profesionalId?.userId?.nombre ?? ""} ${horario.profesionalId?.userId?.apellido ?? ""}`,
        });
    }

    columns.push(
        {
            key: "diaSemana",
            label: "Día",
            render: horario => getNombreDia(horario.diaSemana),
        },
        {
            key: "horaInicio",
            label: "Inicio",
        },
        {
            key: "horaFin",
            label: "Fin",
        },
        {
            key: "activo",
            label: "Estado",
            render: horario => (
                <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                        horario.activo
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    }`}
                >
                    {horario.activo ? "Activo" : "Inactivo"}
                </span>
            ),
        }
    );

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
            data={horarios}
            actions={actions}
        />
    );
}

export default HorariosTable;