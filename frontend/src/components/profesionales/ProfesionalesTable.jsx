import DataTable from "@/components/common/DataTable";
import { Eye, Pencil, Trash2, Clock3 } from "lucide-react";

function ProfesionalesTable({
    profesionales,
    onView,
    onEdit,
    onDelete,
    onHorarios,
}) {

    const columns = [
        {
            key: "nombre",
            label: "Nombre",
            render: (profesional) =>
                `${profesional.userId.nombre} ${profesional.userId.apellido}`,
        },
        {
            key: "email",
            label: "Email",
            render: (profesional) =>
                profesional.userId.email,
        },
        {
            key: "telefono",
            label: "Teléfono",
            render: (profesional) =>
                profesional.userId.telefono,
        },
        {
            key: "especialidades",
            label: "Especialidades",
            render: (profesional) =>
                profesional.especialidades?.length
                ? profesional.especialidades
                .map(e => e.nombre)
                .join(", ")
                : "-",
        },
        {
            key: "activo",
            label: "Estado",
            render: (profesional) => (
                <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                        profesional.activo
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    }`}
                >
                    {profesional.activo ? "Activo" : "Inactivo"}
                </span>
            ),
        },
    ];

    const actions = [
    onView && {
        label: "Ver",
        icon: Eye,
        className: "w-5 h-5 text-blue-600",
        onClick: onView,
    },
    onEdit && {
        label: "Editar",
        icon: Pencil,
        className: "w-5 h-5 text-green-600",
        onClick: onEdit,
    },
    onHorarios && {
    label: "Horarios",
    icon: Clock3,
    className: "w-5 h-5 text-indigo-600",
    onClick: onHorarios,
    },
    onDelete && {
        label: "Eliminar",
        icon: Trash2,
        className: "w-5 h-5 text-red-600",
        onClick: onDelete,
    },
].filter(Boolean);

    return (
        <DataTable
            columns={columns}
            data={profesionales}
            actions={actions}
        />
    );
}

export default ProfesionalesTable;