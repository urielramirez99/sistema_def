import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function Sidebar() {
    const location = useLocation();

    const {
        user,
        logout,
        hasRole
    } = useAuth();

    const menuItems = [
        {
            label: "Dashboard",
            path: "/dashboard",
            roles: [
                "admin",
                "recepcionista",
                "profesional"
            ]
        },
        {
            label: "Agenda",
            path: "/agenda",
            roles: [
                "admin",
                "recepcionista",
                "profesional"
            ]
        },
        {
            label: "Turnos",
            path: "/turnos",
            roles: [
                "admin",
                "recepcionista",
                "profesional"
            ]
        },
        {
            label: "Clientes",
            path: "/clientes",
            roles: [
                "admin",
                "recepcionista"
            ]
        },
        {
            label: "Tratamientos",
            path: "/tratamientos",
            roles: [
                "admin",
                "recepcionista",
                "profesional"
            ]
        },
        {
            label: "Profesionales",
            path: "/profesionales",
            roles: ["admin"]
        },
        {
            label: "Usuarios",
            path: "/usuarios",
            roles: ["admin"]
        }
    ];

    const menuItemsVisibles = menuItems.filter((item) =>
        hasRole(...item.roles)
    );

    return (
        <aside className="w-64 bg-slate-900 text-white flex flex-col">
            <div className="p-6 border-b border-slate-700">
                <h1 className="text-xl font-bold">
                    Sistema Láser
                </h1>

                <p className="text-sm text-slate-400 mt-1">
                    {user?.nombre} {user?.apellido}
                </p>

                <p className="text-xs text-slate-500 capitalize">
                    {user?.rol}
                </p>
            </div>

            <nav className="flex-1 p-4">
                <ul className="space-y-2">
                    {menuItemsVisibles.map((item) => (
                        <li key={item.path}>
                            <Link
                                to={item.path}
                                className={`block rounded-lg px-4 py-2 transition ${
                                    location.pathname === item.path
                                        ? "bg-slate-700"
                                        : "hover:bg-slate-800"
                                }`}
                            >
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="p-4 border-t border-slate-700">
                <button
                    onClick={logout}
                    className="w-full rounded-lg bg-red-600 py-2 hover:bg-red-700 transition"
                >
                    Cerrar sesión
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;