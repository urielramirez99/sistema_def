import { useEffect, useState } from "react";

import Layout from "@/components/layout/Layout";
import DashboardService from "@/services/dashboard.service";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatsGrid from "@/components/dashboard/StatsGrid";
import UpcomingAppointments from "@/components/dashboard/UpcomingAppointments";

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

        <UpcomingAppointments
            turnos={dashboard.proximosTurnos}
        />

    </div>

    </Layout>
    );
}

export default DashboardPage;