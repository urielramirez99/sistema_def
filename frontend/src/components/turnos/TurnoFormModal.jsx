import { useState } from "react";

import Modal from "@/components/ui/Modal";
import TurnoForm from "./TurnoForm";

import TurnoService from "@/services/turno.service";

import { useToast } from "@/context/ToastContext";

function TurnoFormModal({
    open,
    onOpenChange,
    turno = null,
    onSuccess,
}) {

    const [loading, setLoading] = useState(false);

    const { showToast } = useToast();

    async function handleSubmit(formData) {
        try {
            setLoading(true);
            if (turno) {
                await TurnoService.update(
                    turno._id,
                    formData
                );
                showToast(
                    "Turno actualizado correctamente",
                    "success"
                );
            } else {
                await TurnoService.create(
                    formData
                );
                showToast(
                    "Turno creado correctamente",
                    "success"
                );
            }
            onSuccess();
            onOpenChange(false);
        } catch (error) {
            /* console.error(error); */
            console.log(error.response);
            console.log(error.response?.data);
            const mensaje =
                error.response?.data?.message ||
                "Ocurrió un error al guardar el turno";
            showToast(
                mensaje,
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
                turno
                    ? "Editar Turno"
                    : "Nuevo Turno"
            }
            size="xl"
        >

            <TurnoForm
                initialData={turno}
                loading={loading}
                onSubmit={handleSubmit}
                onCancel={() => onOpenChange(false)}
            />

        </Modal>

    );

}

export default TurnoFormModal;