import { Routes, Route, Navigate } from "react-router-dom";

import LoginPage from "@/pages/Login/LoginPage";
import DashboardPage from "@/pages/Dashboard/DashboardPage";
import AgendaPage from "@/pages/Agenda/AgendaPage";
import ClientesPage from "@/pages/Clientes/ClientesPage";
import TurnosPage from "@/pages/Turnos/TurnosPage";
import ProfesionalesPage from "@/pages/Profesionales/ProfesionalesPage";
import TratamientosPage from "@/pages/Tratamientos/TratamientosPage";
import UsuariosPage from "@/pages/Usuarios/UsuariosPage";
import HorariosProfesionalPage from "@/pages/Horarios/HorariosProfesionalPage";

import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";

function AppRoutes() {
    return (
        <Routes>

            <Route
                path="/login"
                element={
                    <PublicRoute>
                        <LoginPage />
                    </PublicRoute>
                }
            />

            <Route
                path="/dashboard"
                element={
                    <PrivateRoute
                        allowedRoles={[
                            "admin",
                            "recepcionista",
                            "profesional"
                        ]}
                    >
                        <DashboardPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/agenda"
                element={
                    <PrivateRoute
                        allowedRoles={[
                            "admin",
                            "recepcionista",
                            "profesional"
                        ]}
                    >
                        <AgendaPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/turnos"
                element={
                    <PrivateRoute
                        allowedRoles={[
                            "admin",
                            "recepcionista",
                            "profesional"
                        ]}
                    >
                        <TurnosPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/clientes"
                element={
                    <PrivateRoute
                        allowedRoles={[
                            "admin",
                            "recepcionista"
                        ]}
                    >
                        <ClientesPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/tratamientos"
                element={
                    <PrivateRoute
                        allowedRoles={[
                            "admin",
                            "recepcionista",
                            "profesional"
                        ]}
                    >
                        <TratamientosPage />
                    </PrivateRoute>
                }
            />

            
            <Route
                path="/profesionales"
                element={
                    <PrivateRoute allowedRoles={["admin"]}>
                        <ProfesionalesPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/profesionales/:id/horarios"
                element={
                    <PrivateRoute allowedRoles={["admin"]}>
                        <HorariosProfesionalPage />
                    </PrivateRoute>
                }
            />
            
            <Route
                path="/usuarios"
                element={
                    <PrivateRoute allowedRoles={["admin"]}>
                        <UsuariosPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="*"
                element={
                    <Navigate
                        to="/dashboard"
                        replace
                    />
                }
            />

        </Routes>
    );
}

export default AppRoutes;