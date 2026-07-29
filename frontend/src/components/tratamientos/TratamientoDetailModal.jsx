import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

function TratamientoDetailModal({
    open,
    onOpenChange,
    tratamiento,
}) {
    if (!tratamiento) return null;

    return (
        <Modal
            open={open}
            onClose={() => onOpenChange(false)}
            title="Información del Tratamiento"
            size="lg"
        >
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <p className="text-sm text-gray-500">
                        Nombre
                    </p>
                    <p>{tratamiento.nombre}</p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">
                        Precio
                    </p>
                    <p>
                        $
                        {tratamiento.precio.toLocaleString("es-AR")}
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">
                        Duración
                    </p>
                    <p>
                        {tratamiento.duracionMinutos} minutos
                    </p>
                </div>
                <div>
                    <p className="text-sm text-gray-500">
                        Sesiones recomendadas
                    </p>
                    <p>
                        {tratamiento.sesionesRecomendadas}
                    </p>
                </div>
                <div className="col-span-2">
                    <p className="text-sm text-gray-500">
                        Descripción
                    </p>
                    <p>
                        {tratamiento.descripcion || "-"}
                    </p>
                </div>
                <div className="col-span-2">
                    <p className="text-sm text-gray-500">
                        Estado
                    </p>
                    <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                            tratamiento.activo
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                        }`}
                    >
                        {tratamiento.activo
                            ? "Activo"
                            : "Inactivo"}
                    </span>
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

export default TratamientoDetailModal;