function StatusBadge({
    rol,
    activo
}) {
    // -----------------------
    // BADGES DE ROL
    // -----------------------

    if (rol) {
        const roles = {
            admin: {
                text: "Administrador",
                className: "bg-red-100 text-red-700"
            },
            profesional: {
                text: "Profesional",
                className: "bg-blue-100 text-blue-700"
            },
            recepcionista: {
                text: "Recepcionista",
                className: "bg-green-100 text-green-700"
            }
        };
        const config = roles[rol];
        return (
            <span
                className={`
                    inline-flex
                    rounded-full
                    px-3
                    py-1
                    text-xs
                    font-medium
                    ${config.className}
                `}
            >
                {config.text}
            </span>
        )}
    // BADGES ACTIVO / INACTIVO

    return (
        <span
            className={`
                inline-flex
                rounded-full
                px-3
                py-1
                text-xs
                font-medium
                ${
                    activo
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-200 text-gray-700"
                }
            `}
        >
            {activo ? "Activo" : "Inactivo"}
        </span>
    );
}

export default StatusBadge;