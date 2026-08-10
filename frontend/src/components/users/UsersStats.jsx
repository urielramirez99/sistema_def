import {Users, Shield, Stethoscope, Briefcase } from "lucide-react";

function UsersStats({ usuarios }) {

    const total = usuarios.length;
    const admins = usuarios.filter(
        u => u.rol === "admin"
    ).length;
    const profesionales = usuarios.filter(
        u => u.rol === "profesional"
    ).length;
    const recepcionistas = usuarios.filter(
        u => u.rol === "recepcionista"
    ).length;
    const cards = [
        {
            title: "Usuarios",
            value: total,
            icon: Users,
            color: "bg-blue-500"
        },
        {
            title: "Admins",
            value: admins,
            icon: Shield,
            color: "bg-red-500"
        },
        {
            title: "Profesionales",
            value: profesionales,
            icon: Stethoscope,
            color: "bg-purple-500"
        },
        {
            title: "Recepcionistas",
            value: recepcionistas,
            icon: Briefcase,
            color: "bg-green-500"
        }
    ];

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => {
                const Icon = card.icon;
                return (
                    <div
                        key={card.title}
                        className="rounded-xl bg-white p-5 shadow border"
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-500">
                                    {card.title}
                                </p>
                                <h2 className="mt-2 text-3xl font-bold">
                                    {card.value}
                                </h2>
                            </div>
                            <div
                                className={`${card.color} rounded-xl p-3 text-white`}
                            >
                                <Icon size={24} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default UsersStats;