import { useState } from "react";

import Modal from "@/components/ui/Modal";
import ProfesionalForm from "./ProfesionalForm";

import ProfesionalService from "@/services/profesional.service";

import { useToast } from "@/context/ToastContext";

function ProfesionalFormModal({
    open,
    onOpenChange,
    profesional = null,
    onSuccess,
}) {
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();
    async function handleSubmit(formData) {
        try {
            setLoading(true);
            if (profesional) {
                await ProfesionalService.update(
                    profesional._id,
                    formData
                );
                showToast(
                    "Profesional actualizado correctamente",
                    "success"
                );
            } else {
                await ProfesionalService.create(
                    formData
                );
                showToast(
                    "Profesional creado correctamente",
                    "success"
                );
            }
            onOpenChange(false);
            onSuccess();
        } catch (error) {
            console.error(error);
            showToast(
                "Ocurrió un error al guardar el profesional",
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
                profesional
                ? `Editar ${profesional.userId.nombre} ${profesional.userId.apellido}`
                : "Nuevo Profesional"
            }
            size="lg"
        >

            <ProfesionalForm
                initialData={profesional}
                loading={loading}
                onSubmit={handleSubmit}
                onCancel={() => onOpenChange(false)}
            />

        </Modal>

    );

}

export default ProfesionalFormModal;