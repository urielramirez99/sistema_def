import { useAuth } from "@/context/AuthContext";

function Navbar() {
    const { user } = useAuth();

    return (
        <header className="h-16 bg-white border-b flex items-center justify-between px-6">
            <h2 className="font-semibold text-lg">
                Sistema de Gestión
            </h2>

            <div className="text-right">
                <p className="font-medium">
                    {user?.nombre || "Invitado"}
                </p>

                <p className="text-sm text-gray-500">
                    {user?.rol || ""}
                </p>
            </div>
        </header>
    );
}

export default Navbar;