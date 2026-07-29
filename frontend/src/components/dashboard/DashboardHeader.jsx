import { CalendarDays } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

function DashboardHeader() {

    const { user } = useAuth();

    const fecha = new Date().toLocaleDateString("es-AR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">

            <div>

                <h1 className="text-3xl font-bold">
                    Dashboard
                </h1>

                <p className="text-gray-500 mt-1">
                    Bienvenido, <span className="font-semibold">{user?.nombre}</span>
                </p>

            </div>

            <div className="flex items-center gap-2 rounded-lg border bg-white px-4 py-2 shadow-sm">

                <CalendarDays className="w-5 h-5 text-blue-600"/>

                <span className="text-sm text-gray-600 capitalize">
                    {fecha}
                </span>

            </div>

        </div>

    );
}

export default DashboardHeader;