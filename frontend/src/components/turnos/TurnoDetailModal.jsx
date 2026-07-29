import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";
import { formatDate } from "../../utils/date";

function TurnoDetailModal({
    open,
    onOpenChange,
    turno,
}) {

    if (!turno) return null;

    return (
        <Modal
            open={open}
            onClose={() => onOpenChange(false)}
            title="Información del Turno"
            size="lg"
        >

            <div className="grid grid-cols-2 gap-4">

                <div>
                    <p className="text-sm text-gray-500">
                        Cliente
                    </p>
                    <p>
                        {turno.clienteId.nombre}{" "}
                        {turno.clienteId.apellido}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Profesional
                    </p>
                    <p>
                        {turno.profesionalId.userId.nombre}{" "}
                        {turno.profesionalId.userId.apellido}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Tratamiento
                    </p>
                    <p>
                        {turno.tratamientoId.nombre}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Fecha
                    </p>
                    <p>
                        {formatDate(turno.fecha)}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Hora inicio
                    </p>
                    <p>
                        {turno.horaInicio}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Hora fin
                    </p>
                    <p>
                        {turno.horaFin}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Estado
                    </p>

                    <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                            turno.estado === "pendiente"
                                ? "bg-yellow-100 text-yellow-700"
                                : turno.estado === "confirmado"
                                ? "bg-green-100 text-green-700"
                                : turno.estado === "cancelado"
                                ? "bg-red-100 text-red-700"
                                : "bg-blue-100 text-blue-700"
                        }`}
                    >
                        {turno.estado}
                    </span>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Observaciones
                    </p>

                    <p>
                        {turno.observaciones || "-"}
                    </p>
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

export default TurnoDetailModal;