import DataTable from "@/components/common/DataTable";
import { Eye, Pencil, Trash2 } from "lucide-react";

function ClientesTable({
    clientes,
    onView,
    onEdit,
    onDelete,
}) {

    const columns = [
        {
            key: "nombre",
            label: "Nombre",
            render: (cliente) =>
                `${cliente.nombre} ${cliente.apellido}`,
        },
        {
            key: "dni",
            label: "DNI",
        },
        {
            key: "telefono",
            label: "Teléfono",
        },
        {
            key: "email",
            label: "Email",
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
            data={clientes}
            actions={actions}
        />
    );
}

export default ClientesTable;









