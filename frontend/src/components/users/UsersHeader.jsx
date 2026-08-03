import Button from "@/components/ui/Button";
import { Plus } from "lucide-react";

function UsersHeader({ onNew }) {
    return (
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold">
                    Usuarios
                </h1>
                <p className="text-gray-500 mt-1">
                    Administrá los usuarios del sistema.
                </p>
            </div>
            <Button
                onClick={onNew}
                className="flex items-center gap-2"
            >
                <Plus size={18} />
                Nuevo usuario
            </Button>
        </div>
    );
}

export default UsersHeader;