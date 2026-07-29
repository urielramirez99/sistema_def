import { useState } from "react";

import Modal from "@/components/ui/Modal";
import TratamientoForm from "./TratamientoForm";

import TratamientoService from "@/services/tratamiento.service";

import { useToast } from "@/context/ToastContext";

function TratamientoFormModal({
    open,
    onOpenChange,
    tratamiento = null,
    onSuccess,
}) {
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    async function handleSubmit(formData) {
        try {
            setLoading(true);
            if (tratamiento) {
                await TratamientoService.update(
                    tratamiento._id,
                    formData
                );
                showToast(
                    "Tratamiento actualizado correctamente",
                    "success"
                );
            } else {
                await TratamientoService.create(
                    formData
                );
                showToast(
                    "Tratamiento creado correctamente",
                    "success"
                );
            }
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            console.error(error);
            showToast(
                "Ocurrió un error al guardar el tratamiento",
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
                tratamiento
                    ? "Editar Tratamiento"
                    : "Nuevo Tratamiento"
            }
            size="lg"
        >

            <TratamientoForm
                initialData={tratamiento}
                loading={loading}
                onSubmit={handleSubmit}
                onCancel={() => onOpenChange(false)}
            />

        </Modal>
    );
}

export default TratamientoFormModal;