import { useEffect, useState } from "react";

import Button from "@/components/ui/Button";

import ClienteService from "@/services/cliente.service";
import ProfesionalService from "@/services/profesional.service";
import TratamientoService from "@/services/tratamiento.service";
import TurnoService from "@/services/turno.service";

function TurnoForm({
    initialData = null,
    loading,
    onSubmit,
    onCancel,
}) {

    const [clientes, setClientes] = useState([]);
    const [profesionales, setProfesionales] = useState([]);
    const [tratamientos, setTratamientos] = useState([]);
    const [horariosDisponibles, setHorariosDisponibles] = useState([]);

    const [form, setForm] = useState({
        clienteId: initialData?.clienteId?._id || "",
        profesionalId: initialData?.profesionalId?._id || "",
        tratamientoId: initialData?.tratamientoId?._id || "",
        fecha: initialData?.fecha
            ? initialData.fecha.slice(0, 10)
            : "",
        horaInicio: initialData?.horaInicio || "",
        observaciones: initialData?.observaciones || "",
    });

    useEffect(() => {
        async function loadData() {
            try {

                const [
                    clientesRes,
                    profesionalesRes,
                    tratamientosRes,
                ] = await Promise.all([
                    ClienteService.getAll(),
                    ProfesionalService.getAll(),
                    TratamientoService.getAll(),
                ]);

                setClientes(clientesRes.payload);
                setProfesionales(profesionalesRes.payload);
                setTratamientos(tratamientosRes.payload);

            } catch (error) {
                console.error(error);
            }
        }

        loadData();
    }, []);

    async function cargarHorarios() {
    if (
        !form.profesionalId ||
        !form.tratamientoId ||
        !form.fecha
    ) return;
    try {
        const response =
            await TurnoService.getHorariosDisponibles({
                profesionalId: form.profesionalId,
                tratamientoId: form.tratamientoId,
                fecha: form.fecha
            });
        setHorariosDisponibles(response.payload);
    } catch (error) {
        console.error(error);
        setHorariosDisponibles([]);
    }
    }
    useEffect(() => {
    cargarHorarios();
    }, [
    form.profesionalId,
    form.tratamientoId,
    form.fecha]);

    function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => {
        const nuevo = {
            ...prev,
            [name]: value,
        };
        if (
            name === "profesionalId" ||
            name === "tratamientoId" ||
            name === "fecha"
        ) {
            nuevo.horaInicio = "";
        }
        return nuevo;
    });
    }

    function handleSubmit(e) {
        e.preventDefault();

        onSubmit(form);
    }

    const puedeBuscarHorarios =
    form.profesionalId &&
    form.tratamientoId &&
    form.fecha;

    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >

            {/* Cliente */}

            <div>
                <label className="block mb-2 font-medium">
                    Cliente
                </label>

                <select
                    name="clienteId"
                    value={form.clienteId}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                    required
                >

                    <option value="">
                        Seleccionar cliente...
                    </option>

                    {clientes.map(cliente => (

                        <option
                            key={cliente._id}
                            value={cliente._id}
                        >
                            {cliente.nombre} {cliente.apellido}
                        </option>

                    ))}

                </select>
            </div>

            {/* Profesional */}

            <div>
                <label className="block mb-2 font-medium">
                    Profesional
                </label>

                <select
                    name="profesionalId"
                    value={form.profesionalId}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                    required
                >

                    <option value="">
                        Seleccionar profesional...
                    </option>

                    {profesionales.map(profesional => (

                        <option
                            key={profesional._id}
                            value={profesional._id}
                        >
                            {profesional.userId.nombre}{" "}
                            {profesional.userId.apellido}
                        </option>

                    ))}

                </select>
            </div>

            {/* Tratamiento */}

            <div>
                <label className="block mb-2 font-medium">
                    Tratamiento
                </label>

                <select
                    name="tratamientoId"
                    value={form.tratamientoId}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                    required
                >

                    <option value="">
                        Seleccionar tratamiento...
                    </option>

                    {tratamientos.map(tratamiento => (

                        <option
                            key={tratamiento._id}
                            value={tratamiento._id}
                        >
                            {tratamiento.nombre}
                        </option>

                    ))}

                </select>
            </div>

            {/* Fecha */}

            <div>
                <label className="block mb-2 font-medium">
                    Fecha
                </label>

                <input
                    type="date"
                    name="fecha"
                    value={form.fecha}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                    required
                />
            </div>

            {/* Hora */}

            <div>
                <label className="block mb-2 font-medium">
                    Hora disponible
                </label>
                <select
                name="horaInicio"
                value={form.horaInicio}
                onChange={handleChange}
                className="w-full border rounded-lg px-3 py-2"
                required
                disabled={
                    !form.profesionalId ||
                    !form.tratamientoId ||
                    !form.fecha
                }
                >
                <option value="">
                    {!form.profesionalId ||
                    !form.tratamientoId ||
                    !form.fecha
                        ? "Seleccione profesional, tratamiento y fecha"
                        : horariosDisponibles.length === 0
                ? "No hay horarios disponibles"
                : "Seleccione un horario"}
                </option>
            {horariosDisponibles.map(horario => (

            <option
                key={horario.horaInicio}
                value={horario.horaInicio}
            >
                {horario.horaInicio} - {horario.horaFin}
            </option>
            ))}
        </select>
        
        {puedeBuscarHorarios &&
        horariosDisponibles.length === 0 && (
            <p className="mt-2 text-sm text-red-500">
                No hay horarios disponibles para la fecha seleccionada.
            </p>
        )}

        {form.fecha &&
        horariosDisponibles.length === 0 && (
        <p className="mt-2 text-sm text-red-500">
            No hay horarios disponibles para ese día.
        </p>
        )}
        </div>

            {/* Observaciones */}

            <div>

                <label className="block mb-2 font-medium">
                    Observaciones
                </label>

                <textarea
                    name="observaciones"
                    value={form.observaciones}
                    onChange={handleChange}
                    rows={4}
                    className="w-full border rounded-lg px-3 py-2"
                />

            </div>

            <div className="flex justify-end gap-3">

                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                >
                    Cancelar
                </Button>

                <Button
                    type="submit"
                    loading={loading}
                >
                    Guardar
                </Button>

            </div>

        </form>

    );
}

export default TurnoForm;