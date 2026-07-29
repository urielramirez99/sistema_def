import { Clock } from "lucide-react";

function AppointmentItem({ turno }) {

    return (

        <div className="flex justify-between items-center border-b py-4 last:border-none">

            <div>

                <h3 className="font-semibold">
                    {turno.cliente}
                </h3>

                <p className="text-sm text-gray-500">
                    {turno.tratamiento}
                </p>

            </div>

            <div className="flex items-center gap-2">

                <Clock className="w-4 h-4 text-blue-600"/>

                <span className="font-medium">
                    {turno.horaInicio}
                </span>

            </div>

        </div>

    );

}

export default AppointmentItem;