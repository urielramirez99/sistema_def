import Modal from "@/components/ui/Modal";
import UserForm from "./UserForm";

function UserFormModal({
    open,
    usuario,
    onClose,
    onSubmit
}) {
    return (
        <Modal
            open={open}
            onClose={onClose}
            title={
                usuario
                    ? "Editar usuario"
                    : "Nuevo usuario"
            }
            size="lg"
        >
            <UserForm
                initialData={usuario}
                onSubmit={onSubmit}
                onCancel={onClose}
            />
        </Modal>
    );
}

export default UserFormModal;