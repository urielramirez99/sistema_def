import { Navigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function PrivateRoute({ children, allowedRoles = [] }) {
    const {
        loading,
        isAuthenticated,
        hasRole
    } = useAuth();
    if (loading) {
        return <p>Cargando...</p>;
    }
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    if (
        allowedRoles.length > 0 &&
        !hasRole(...allowedRoles)
    ) {
        return <Navigate to="/dashboard" replace />;
    }
    return children;
}

export default PrivateRoute;