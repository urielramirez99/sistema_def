import {
    Modal,
    Button,
} from "@/components/ui";

function ClienteDetailModal({
    open,
    onOpenChange,
    cliente,
}) {
    if (!cliente) return null;
    return (
        <Modal
            open={open}
            onClose={() => onOpenChange(false)}
            title="Información del Cliente"
            size="lg"
        >

            <div className="grid grid-cols-2 gap-6">

                <div>
                    <p className="text-sm font-medium text-gray-500">
                        Nombre
                    </p>
                    <p className="mt-1 font-semibold">
                        {cliente.nombre || "-"}
                    </p>
                </div>

                <div>
                    <p className="text-sm font-medium text-gray-500">
                        Apellido
                    </p>
                    <p className="mt-1 font-semibold">
                        {cliente.apellido || "-"}
                    </p>
                </div>

                <div>
                    <p className="text-sm font-medium text-gray-500">
                        DNI
                    </p>
                    <p className="mt-1">
                        {cliente.dni || "-"}
                    </p>
                </div>

                <div>
                    <p className="text-sm font-medium text-gray-500">
                        Teléfono
                    </p>
                    <p className="mt-1">
                        {cliente.telefono || "-"}
                    </p>
                </div>

                <div className="col-span-2">
                    <p className="text-sm font-medium text-gray-500">
                        Email
                    </p>
                    <p className="mt-1">
                        {cliente.email || "-"}
                    </p>
                </div>

                <div className="col-span-2">
                    <p className="text-sm font-medium text-gray-500">
                        Dirección
                    </p>
                    <p className="mt-1">
                        {cliente.direccion || "-"}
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

export default ClienteDetailModal;