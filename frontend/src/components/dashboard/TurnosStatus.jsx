function StatusBar({
    label,
    value,
    total,
    color,
    textColor
}) {
    const percentage =
        total > 0
            ? Math.round((value / total) * 100)
            : 0;
    return (
        <div className="space-y-2">
            <div className="flex justify-between text-sm">
                <span className="font-medium">
                    {label}
                </span>
                <span className={textColor}>
                    {value} ({percentage}%)
                </span>
            </div>
            <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                    className={`h-full ${color} rounded-full transition-all duration-500`}
                    style={{
                        width: `${percentage}%`
                    }}
                />
            </div>
        </div>
    );
}

function TurnosStatus({ resumen }) {
    const total = resumen.total;

    return (
        <div className="bg-white rounded-xl p-6 shadow-sm border">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-semibold">
                        Estado de los turnos
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        Distribución de los turnos de hoy
                    </p>
                </div>

                <div className="text-right">
                    <p className="text-sm text-gray-500">
                        Total
                    </p>
                    <p className="text-2xl font-bold">
                        {total}
                    </p>
                </div>
            </div>

            <div className="space-y-6">
                <StatusBar
                    label="Pendientes"
                    value={resumen.pendientes}
                    total={total}
                    color="bg-yellow-500"
                    textColor="text-yellow-600"
                />

                <StatusBar
                    label="Confirmados"
                    value={resumen.confirmados}
                    total={total}
                    color="bg-green-500"
                    textColor="text-green-600"
                />

                <StatusBar
                    label="Cancelados"
                    value={resumen.cancelados}
                    total={total}
                    color="bg-red-500"
                    textColor="text-red-600"
                />
            </div>
        </div>
    );
}

export default TurnosStatus;