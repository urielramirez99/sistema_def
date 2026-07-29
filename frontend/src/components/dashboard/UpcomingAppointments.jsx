import { Card } from "@/components/ui";
import AppointmentItem from "./AppointmentItem";

function UpcomingAppointments({ turnos }) {

    return (

        <Card className="p-6">

            <h2 className="text-xl font-semibold mb-6">
                Próximos turnos
            </h2>

            {

                turnos.length === 0 ? (

                    <div className="text-center py-10 text-gray-500">

                        No hay turnos programados.

                    </div>

                ) : (

                    turnos.map(turno => (

                        <AppointmentItem
                            key={turno.id}
                            turno={turno}
                        />

                    ))

                )

            }

        </Card>

    );

}

export default UpcomingAppointments;