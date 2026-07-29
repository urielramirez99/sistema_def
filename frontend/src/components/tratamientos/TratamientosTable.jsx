import DataTable from "@/components/common/DataTable";
import { Eye, Pencil, Trash2 } from "lucide-react";

function TratamientosTable({
    tratamientos,
    onView,
    onEdit,
    onDelete,
}) {
    const columns = [
        {
            key: "nombre",
            label: "Nombre",
        },
        {
            key: "precio",
            label: "Precio",
            render: (tratamiento) =>
                `$${tratamiento.precio.toLocaleString("es-AR")}`,
        },
        {
            key: "duracionMinutos",
            label: "Duración",
            render: (tratamiento) =>
                `${tratamiento.duracionMinutos} min`,
        },
        {
            key: "sesionesRecomendadas",
            label: "Sesiones",
        },
        {
            key: "activo",
            label: "Estado",
            render: (tratamiento) => (
                <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                        tratamiento.activo
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    }`}
                >
                    {tratamiento.activo
                        ? "Activo"
                        : "Inactivo"}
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
            data={tratamientos}
            actions={actions}
        />
    );
}

export default TratamientosTable;