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
                    <PrivateRoute>
                        <DashboardPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/agenda"
                element={
                    <PrivateRoute>
                        <AgendaPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/clientes"
                element={
                    <PrivateRoute>
                        <ClientesPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/turnos"
                element={
                    <PrivateRoute>
                        <TurnosPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/profesionales"
                element={
                    <PrivateRoute>
                        <ProfesionalesPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/profesionales/:id/horarios"
                element={
                    <PrivateRoute>
                        <HorariosProfesionalPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/tratamientos"
                element={
                    <PrivateRoute>
                        <TratamientosPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="/usuarios"
                element={
                    <PrivateRoute>
                        <UsuariosPage />
                    </PrivateRoute>
                }
            />

            <Route
                path="*"
                element={<Navigate to="/dashboard" replace />}
            />

        </Routes>
    );
}

export default AppRoutes;