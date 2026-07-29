import { useState } from "react";

import Modal from "@/components/ui/Modal";
import HorarioForm from "./HorarioForm";

import HorarioService from "@/services/horario.service";

import { useToast } from "@/context/ToastContext";

function HorarioFormModal({
    open,
    onOpenChange,
    horario = null,
    profesionalId = null, 
    onSuccess,
}) {
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();

    async function handleSubmit(formData) {
        console.log("datos enviados: ", formData)
        try {
            setLoading(true);
            if (horario) {
                await HorarioService.update(
                    horario._id,
                    formData
                );
                showToast(
                    "Horario actualizado correctamente",
                    "success"
                );
            } else {
                await HorarioService.create(
                    formData
                );
                showToast(
                    "Horario creado correctamente",
                    "success"
                );
            }
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            console.error(error);
            showToast(
                "Ocurrió un error al guardar el horario",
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
                horario
                    ? "Editar Horario"
                    : "Nuevo Horario"
            }
            size="lg"
        >

            <HorarioForm
                initialData={horario}
                profesionalId={profesionalId}
                loading={loading}
                onSubmit={handleSubmit}
                onCancel={() => onOpenChange(false)}
            />
        </Modal>
    );

}

export default HorarioFormModal;