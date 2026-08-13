import {
    CalendarCheck,
    Clock,
    CheckCircle,
    XCircle
} from "lucide-react";

function TodaySummary({ resumen }) {

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pendientes */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500">
                            Pendientes
                        </p>
                        <p className="text-3xl font-bold mt-2">
                            {resumen.pendientes}
                        </p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-yellow-50 flex items-center justify-center">
                        <Clock
                            className="w-6 h-6 text-yellow-600"
                        />
                    </div>
                </div>
            </div>
            {/* Confirmados */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500">
                            Confirmados
                        </p>
                        <p className="text-3xl font-bold mt-2">
                            {resumen.confirmados}
                        </p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-green-50 flex items-center justify-center">
                        <CheckCircle
                            className="w-6 h-6 text-green-600"
                        />
                    </div>
                </div>
            </div>
            {/* Cancelados */}
            <div className="bg-white rounded-xl p-6 shadow-sm border">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm text-gray-500">
                            Cancelados
                        </p>
                        <p className="text-3xl font-bold mt-2">
                            {resumen.cancelados}
                        </p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center">
                        <XCircle
                            className="w-6 h-6 text-red-600"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TodaySummary;