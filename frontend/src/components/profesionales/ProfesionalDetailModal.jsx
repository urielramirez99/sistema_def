import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

function ProfesionalDetailModal({
    open,
    onOpenChange,
    profesional,
}) {
    if (!profesional) return null;

    return (
        <Modal
            open={open}
            onClose={() => onOpenChange(false)}
            title="Información del Profesional"
            size="lg"
        >
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <p className="text-sm text-gray-500">
                        Nombre
                    </p>
                    <p>
                        {profesional.userId.nombre}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">
                        Apellido
                    </p>
                    <p>
                        {profesional.userId.apellido}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">
                        Email
                    </p>
                    <p>
                        {profesional.userId.email}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">
                        Teléfono
                    </p>
                    <p>
                        {profesional.userId.telefono}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">
                        Estado
                    </p>
                    <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                            profesional.activo
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                        }`}
                    >
                        {profesional.activo
                            ? "Activo"
                            : "Inactivo"}
                    </span>
                </div>
                <div>
                    <p className="text-sm text-gray-500">
                        Color del calendario
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                        <div
                            className="w-6 h-6 rounded-full border"
                            style={{
                                backgroundColor:
                                    profesional.colorCalendario,
                            }}
                        />
                        <span>
                            {profesional.colorCalendario}
                        </span>
                    </div>
                </div>
                <div className="col-span-2">
                    <p className="text-sm text-gray-500 mb-2">
                        Especialidades
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {profesional.especialidades?.length ? (
                        profesional.especialidades.map(tratamiento => (
                        <span
                            key={tratamiento._id}
                            className="px-3 py-1 bg-pink-100 text-pink-700 rounded-full text-sm">
                            {tratamiento.nombre}
                        </span>
                        ))
                        ) : ( <span className="text-gray-500">
                            Sin especialidades
                        </span>
                    )}
                    </div>
                </div>
            </div>

            <div className="flex justify-end mt-8">
                <Button
                    variant="outline"
                    onClick={() => onOpenChange(false)}
                >
                    Cerrar
                </Button>
            </div>
        </Modal>
    );
}

export default ProfesionalDetailModal;