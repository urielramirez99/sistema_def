import { CalendarPlus, UserPlus, CalendarDays } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui";

function QuickActions() {
    const navigate = useNavigate();
    const actions = [
        {
            title: "Nuevo turno",
            description: "Crear un nuevo turno",
            icon: CalendarPlus,
            path: "/turnos/nuevo",
        },
        {
            title: "Nuevo cliente",
            description: "Registrar un cliente",
            icon: UserPlus,
            path: "/clientes",
        },
        {
            title: "Ver agenda",
            description: "Consultar agenda",
            icon: CalendarDays,
            path: "/agenda",
        },
    ];

    return (
        <div>
            <h2 className="text-xl font-semibold mb-4">
                Acciones rápidas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {actions.map((action) => {
                    const Icon = action.icon;
                    return (
                        <Card
                            key={action.title}
                            onClick={() => navigate(action.path)}
                            className="p-5 cursor-pointer hover:shadow-md transition"
                        >
                            <div className="flex items-center gap-4">
                                <div className="p-3 rounded-lg bg-blue-50 text-blue-600">
                                    <Icon className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">
                                        {action.title}
                                    </h3>
                                    <p className="text-sm text-gray-500">
                                        {action.description}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </div>
    );
}

export default QuickActions;