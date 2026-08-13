import {
    Users,
    UserRound,
    Syringe,
    CalendarDays,
    Clock,
    CheckCircle,
    XCircle
} from "lucide-react";

import StatCard from "./StatCard";

function StatsGrid({ estadisticas }) {

    return (

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">

            <StatCard
                title="Clientes"
                value={estadisticas.clientes}
                icon={<Users />}
                color="text-blue-600"
            />

            <StatCard
                title="Profesionales"
                value={estadisticas.profesionales}
                icon={<UserRound />}
                color="text-green-600"
            />

            <StatCard
                title="Turnos hoy"
                value={estadisticas.turnosHoy}
                icon={<CalendarDays />}
                color="text-orange-600"
            />

            {/* <StatCard
                title="Pendientes"
                value={estadisticas.turnosPendientes}
                icon={<Clock />}
                color="text-yellow-600"
            />

            <StatCard
                title="Confirmados"
                value={estadisticas.turnosConfirmados}
                icon={<CheckCircle />}
                color="text-green-600"
            />

            <StatCard
                title="Cancelados"
                value={estadisticas.turnosCancelados}
                icon={<XCircle />}
                color="text-red-600"
            /> */}

            <StatCard
                title="Tratamientos"
                value={estadisticas.tratamientos}
                icon={<Syringe />}
                color="text-purple-600"
            />

        </div>
    );
}

export default StatsGrid;

