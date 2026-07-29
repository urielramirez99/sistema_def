import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

import { getNombreDia } from "@/utils/dias";

function HorarioDetailModal({
    open,
    onOpenChange,
    horario,
    hideProfesional = fasle
}) {
    if (!horario) return null;

    return (
        <Modal
            open={open}
            onClose={() => onOpenChange(false)}
            title="Información del Horario"
            size="lg"
        >
            <div className="grid grid-cols-2 gap-4">

                {!hideProfesional && (
                <div>
                    <p className="text-sm text-gray-500">
                        Profesional
                    </p>
                    <p>
                        {horario.profesionalId?.userId?.nombre}{" "}
                        {horario.profesionalId?.userId?.apellido}
                    </p>
                </div>
                )}

                <div>
                    <p className="text-sm text-gray-500">
                        Día
                    </p>
                    <p>
                        {getNombreDia(horario.diaSemana)}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Hora de inicio
                    </p>
                    <p>
                        {horario.horaInicio}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Hora de fin
                    </p>
                    <p>
                        {horario.horaFin}
                    </p>
                </div>

                <div>
                    <p className="text-sm text-gray-500">
                        Estado
                    </p>

                    <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                            horario.activo
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-700"
                        }`}
                    >
                        {horario.activo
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

export default HorarioDetailModal;