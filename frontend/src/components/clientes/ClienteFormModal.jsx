import { useState } from "react";

import Modal from "@/components/ui/Modal";
import ClienteForm from "./ClienteForm";
import ClienteService from "@/services/cliente.service";
import { useToast } from "@/context/ToastContext";

function ClienteFormModal({
    open,
    onOpenChange,
    cliente = null,
    onSuccess,
}) {
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    async function handleSubmit(formData) {
        try {
            setLoading(true);
            if (cliente) {
                await ClienteService.update(
                    cliente._id,
                    formData
                );
                showToast(
                "Cliente actualizado correctamente",
                "success"
                );
            } else {
                await ClienteService.create(
                    formData
                );
                showToast(
                "Cliente creado correctamente",
                "success"
                );
            }
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            console.error(error);
            showToast(
            "Ocurrió un error al guardar el cliente",
            "error"
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <Modal
            open={open}
            onClose={() => onOpenChange(false)}
            title={
                cliente
                    ? "Editar Cliente"
                    : "Nuevo Cliente"
            }
            size="lg"
        >
            <ClienteForm
                initialData={cliente}
                loading={loading}
                onSubmit={handleSubmit}
                onCancel={() => onOpenChange(false)}
            />
        </Modal>
    );
}

export default ClienteFormModal;