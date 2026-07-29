import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

function ConfirmDialog({
    open,
    onClose,
    onConfirm,
    loading = false,
    title = "Confirmar",
    description = "¿Estás seguro de realizar esta acción?",
    confirmText = "Aceptar",
    cancelText = "Cancelar",
    danger = false,
}) {
    return (
        <Modal
            open={open}
            onClose={onClose}
            title={title}
            size="md"
        >
            <div className="space-y-6">
                <p className="text-gray-600">
                    {description}
                </p>
                <div className="flex justify-end gap-3">
                    <Button
                        variant="outline"
                        onClick={onClose}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        loading={loading}
                        variant={danger ? "destructive" : "primary"}
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </Button>

                </div>

            </div>

        </Modal>

    );

}

export default ConfirmDialog;