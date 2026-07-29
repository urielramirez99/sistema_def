import {
    Users,
    UserRound,
    Syringe,
    CalendarDays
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
                title="Tratamientos"
                value={estadisticas.tratamientos}
                icon={<Syringe />}
                color="text-purple-600"
            />

            <StatCard
                title="Turnos Hoy"
                value={estadisticas.turnosHoy}
                icon={<CalendarDays />}
                color="text-orange-600"
            />

        </div>

    );
}

export default StatsGrid;