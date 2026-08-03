import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

function ConfirmModal({
    open,
    title = "Confirmar",
    message,
    confirmText = "Eliminar",
    cancelText = "Cancelar",
    loading = false,
    onConfirm,
    onCancel
}) {
    return (
        <Modal
            open={open}
            onClose={onCancel}
            title={title}
            size="sm"
        >
            <div className="space-y-6">
                <p className="text-gray-600">
                    {message}
                </p>
                <div className="flex justify-end gap-3">
                    <Button
                        variant="outline"
                        onClick={onCancel}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        variant="danger"
                        loading={loading}
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}

export default ConfirmModal;