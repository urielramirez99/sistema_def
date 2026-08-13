import { useEffect, useState } from "react";

import Layout from "@/components/layout/Layout";
import DashboardService from "@/services/dashboard.service";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsGrid from "@/components/dashboard/StatsGrid";
import UpcomingAppointments from "@/components/dashboard/UpcomingAppointments";
import QuickActions from "@/components/dashboard/QuickActions";
import TodaySummary from "@/components/dashboard/TodaySummary";
import TurnosStatus from "@/components/dashboard/TurnosStatus";

function DashboardPage() {

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        async function loadDashboard() {
            try {
                const response = await DashboardService.getDashboard();
                setDashboard(response.payload);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        loadDashboard();
    }, []);
    if (loading) {
        return (
            <Layout>
                Cargando...
            </Layout>
        );
    }
    return (
    <Layout>

        <div className="space-y-8">
            <DashboardHeader />

            <StatsGrid
                estadisticas={dashboard.estadisticas}
            />

            <TodaySummary
                resumen={dashboard.resumenTurnosHoy}
            />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <TurnosStatus
                    resumen={dashboard.resumenTurnosHoy}
                />

                <UpcomingAppointments
                    turnos={dashboard.proximosTurnos}
                />
            </div>
        </div>

    </Layout>
    );
}

export default DashboardPage;