import Modal from "@/components/ui/Modal";

function UserDetailModal({
    open,
    usuario,
    onClose
}) {
    if (!usuario) return null;
    return (
        <Modal
            open={open}
            onClose={onClose}
            title="Detalle del usuario"
            size="md"
        >
            <div className="space-y-4">

                <div>
                    <p className="text-sm text-gray-500">
                        Nombre
                    </p>

                    <p className="font-medium">
                        {usuario.nombre} {usuario.apellido}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Email
                    </p>

                    <p className="font-medium">
                        {usuario.email}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Teléfono
                    </p>

                    <p className="font-medium">
                        {usuario.telefono}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Rol
                    </p>

                    <span className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700 capitalize">
                        {usuario.rol}
                    </span>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Estado
                    </p>

                    <span
                        className={`inline-flex rounded-full px-3 py-1 text-sm ${
                            usuario.activo
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                        }`}
                    >
                        {usuario.activo
                            ? "Activo"
                            : "Inactivo"}
                    </span>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Último login
                    </p>

                    <p className="font-medium">
                        {usuario.ultimoLogin
                            ? new Date(
                                usuario.ultimoLogin
                            ).toLocaleString("es-AR")
                            : "Nunca"}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Fecha de creación
                    </p>

                    <p className="font-medium">
                        {new Date(
                            usuario.createdAt
                        ).toLocaleDateString("es-AR")}
                    </p>
                </div>

            </div>
        </Modal>
    );
}

export default UserDetailModal;