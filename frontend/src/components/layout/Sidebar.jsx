import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

function Sidebar() {
    const location = useLocation();
    const { user, logout } = useAuth();

    const menuItems = [
        { label: "Dashboard", path: "/dashboard" },
        { label: "Agenda", path: "/agenda" },
        { label: "Turnos", path: "/turnos" },
        { label: "Clientes", path: "/clientes" },
        { label: "Tratamientos", path: "/tratamientos" },
    ];

    if (user?.rol === "admin") {
        menuItems.push(
            { label: "Profesionales", path: "/profesionales" },
            { label: "Usuarios", path: "/usuarios" }
        );
    }

    return (
        <aside className="w-64 bg-slate-900 text-white flex flex-col">
            <div className="p-6 border-b border-slate-700">
                <h1 className="text-xl font-bold">
                    Sistema Láser
                </h1>
            </div>

            <nav className="flex-1 p-4">
                <ul className="space-y-2">
                    {menuItems.map((item) => (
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
                    className="w-full rounded-lg bg-red-600 py-2 hover:bg-red-700"
                >
                    Cerrar sesión
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;