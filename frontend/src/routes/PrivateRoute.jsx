import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function PrivateRoute({ children, allowedRoles = [] }) {
    const { loading, isAuthenticated, user } = useAuth();

    // Esperar a que termine de cargar la sesión
    if (loading) {
        return <p>Cargando...</p>;
    }

    // Si no está autenticado, enviar al login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Si la ruta requiere roles específicos
    if (
        allowedRoles.length > 0 &&
        !allowedRoles.includes(user?.rol)
    ) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

export default PrivateRoute;