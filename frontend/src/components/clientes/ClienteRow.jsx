import { Pencil, Trash2, Eye } from "lucide-react";

function ClienteRow({ cliente, onView, onEdit, onDelete }) {
    return (
        <tr className="border-b hover:bg-gray-50">
            <td className="px-4 py-3">
                {cliente.nombre} {cliente.apellido}
            </td>

            <td className="px-4 py-3">
                {cliente.dni}
            </td>

            <td className="px-4 py-3">
                {cliente.telefono}
            </td>

            <td className="px-4 py-3">
                {cliente.email}
            </td>

            <td className="px-4 py-3">

                <div className="flex gap-2">

                    <button onClick={() => onView(cliente._id)}>
                        <Eye className="w-5 h-5 text-blue-600" />
                    </button>

                    <button onClick={() => onEdit(cliente)}  >
                        <Pencil className="w-5 h-5 text-green-600"/>
                    </button>

                    <button onClick={() => onDelete(cliente)}>
                        <Trash2 className="w-5 h-5 text-red-600"/>
                    </button>

                </div>

            </td>

        </tr>
    );
}

export default ClienteRow;