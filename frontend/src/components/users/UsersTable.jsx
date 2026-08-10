import {Eye,Pencil,Trash2,Shield,Stethoscope,Briefcase,Circle} from "lucide-react";

function UsersTable({
    usuarios,
    loading,
    onView,
    onEdit,
    onDelete
}) {
    if (loading) {
        return (
            <div className="rounded-xl bg-white p-10 text-center shadow">
                Cargando usuarios...
            </div>
        );
    }
    if (usuarios.length === 0) {
        return (
            <div className="rounded-xl bg-white p-10 text-center shadow text-gray-500">
                No se encontraron usuarios.
            </div>
        );
    }
    const roles = {
        admin: {
            color: "bg-red-100 text-red-700",
            icon: Shield
        },
        profesional: {
            color: "bg-purple-100 text-purple-700",
            icon: Stethoscope
        },
        recepcionista: {
            color: "bg-green-100 text-green-700",
            icon: Briefcase
        }
    };
    return (
        <div className="overflow-hidden rounded-xl bg-white shadow">
            <table className="w-full">
                <thead className="bg-gray-50">
                    <tr className="text-left text-gray-600 text-sm">
                        <th className="px-6 py-4">
                            Usuario
                        </th>
                        <th className="px-6 py-4">
                            Email
                        </th>
                        <th className="px-6 py-4">
                            Teléfono
                        </th>
                        <th className="px-6 py-4">
                            Rol
                        </th>
                        <th className="px-6 py-4">
                            Estado
                        </th>
                        <th className="px-6 py-4">
                            Último acceso
                        </th>
                        <th className="px-6 py-4 text-center">
                            Acciones
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {usuarios.map(usuario => {
                        const rol = roles[usuario.rol];
                        const RolIcon = rol.icon;
                        const iniciales =
                            `${usuario.nombre[0]}${usuario.apellido[0]}`
                                .toUpperCase();
                        return (
                            <tr
                                key={usuario._id}
                                className="border-t hover:bg-gray-50 transition"
                            >
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
                                            {iniciales}
                                        </div>
                                        <div>
                                            <p className="font-semibold">
                                                {usuario.nombre}{" "}
                                                {usuario.apellido}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                ID: {usuario._id.slice(-6)}
                                            </p>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    {usuario.email}
                                </td>
                                <td className="px-6 py-4">
                                    {usuario.telefono}
                                </td>
                                <td className="px-6 py-4">
                                    <span
                                        className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm ${rol.color}`}
                                    >
                                        <RolIcon size={15} />
                                        {usuario.rol}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex items-center gap-2">
                                        <Circle
                                            size={10}
                                            fill={
                                                usuario.activo
                                                    ? "#22c55e"
                                                    : "#ef4444"
                                            }
                                            className={
                                                usuario.activo
                                                    ? "text-green-500"
                                                    : "text-red-500"
                                            }
                                        />
                                        {usuario.activo
                                            ? "Activo"
                                            : "Inactivo"}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500">
                                    {usuario.ultimoLogin
                                        ? new Date(
                                            usuario.ultimoLogin
                                        ).toLocaleString("es-AR")
                                        : "Nunca"}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-center gap-2">
                                        <button
                                            onClick={() => onView(usuario)}
                                            className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                                            title="Ver"
                                        >
                                            <Eye size={18} />
                                        </button>
                                        <button
                                            onClick={() => onEdit(usuario)}
                                            className="rounded-lg bg-yellow-50 p-2 text-yellow-600 hover:bg-yellow-100"
                                            title="Editar"
                                        >
                                            <Pencil size={18} />
                                        </button>
                                        <button
                                            onClick={() => onDelete(usuario)}
                                            className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                                            title="Eliminar"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default UsersTable;