import { Eye, Pencil, Trash2 } from "lucide-react";

function UsersTable({
    usuarios,
    onView,
    onEdit,
    onDelete
}) {
    const rolColor = {
        admin: "bg-red-100 text-red-700",
        profesional: "bg-blue-100 text-blue-700",
        recepcionista: "bg-green-100 text-green-700",
    };
    const rolTexto = {
        admin: "Administrador",
        profesional: "Profesional",
        recepcionista: "Recepcionista",
    };
    return (
        <div className="bg-white rounded-xl shadow overflow-x-auto">
            <table className="w-full">
                <thead className="bg-gray-50">
                    <tr className="text-left">
                        <th className="px-6 py-3">
                            Nombre
                        </th>
                        <th className="px-6 py-3">
                            Email
                        </th>
                        <th className="px-6 py-3">
                            Teléfono
                        </th>
                        <th className="px-6 py-3">
                            Rol
                        </th>
                        <th className="px-6 py-3">
                            Estado
                        </th>
                        <th className="px-6 py-3">
                            Último acceso
                        </th>
                        <th className="px-6 py-3 text-center">
                            Acciones
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.length === 0 ? (
                        <tr>
                            <td
                                colSpan={7}
                                className="py-10 text-center text-gray-500"
                            >
                                No hay usuarios registrados.
                            </td>
                        </tr>
                    ) : (
                        usuarios.map(usuario => (
                            <tr
                                key={usuario._id}
                                className="border-t hover:bg-gray-50 transition"
                            >
                                <td className="px-6 py-4 font-medium">
                                    {usuario.nombre} {usuario.apellido}
                                </td>
                                <td className="px-6 py-4">
                                    {usuario.email}
                                </td>
                                <td className="px-6 py-4">
                                    {usuario.telefono}
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium ${rolColor[usuario.rol]}`}
                                    >
                                        {rolTexto[usuario.rol]}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                                            usuario.activo
                                                ? "bg-green-100 text-green-700"
                                                : "bg-gray-200 text-gray-700"
                                        }`}
                                    >
                                        {usuario.activo
                                            ? "Activo"
                                            : "Inactivo"}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    {usuario.ultimoLogin
                                        ? new Date(
                                            usuario.ultimoLogin
                                        ).toLocaleString("es-AR")
                                        : "-"}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-center gap-4">
                                        <button
                                            onClick={() => onView(usuario)}
                                            className="text-gray-500 hover:text-blue-600 transition"
                                            title="Ver detalle"
                                        >
                                            <Eye size={18}/>
                                        </button>
                                        <button
                                            onClick={() => onEdit(usuario)}
                                            className="text-gray-500 hover:text-yellow-600 transition"
                                            title="Editar"
                                        >
                                            <Pencil size={18}/>
                                        </button>
                                        <button
                                            onClick={() => {
                                                if (
                                                    window.confirm(
                                                        `¿Eliminar al usuario ${usuario.nombre} ${usuario.apellido}?`
                                                    )
                                                ) {
                                                    onDelete(usuario);
                                                }
                                            }}
                                            className="text-gray-500 hover:text-red-600 transition"
                                            title="Eliminar"
                                        >
                                            <Trash2 size={18}/>
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default UsersTable;