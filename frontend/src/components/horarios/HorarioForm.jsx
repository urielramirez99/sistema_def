import { useEffect, useState } from "react";

import Button from "@/components/ui/Button";

import ProfesionalService from "@/services/profesional.service";

import { DIAS_SEMANA } from "@/utils/dias";

function HorarioForm({
    initialData = null,
    profesionalId = null,
    loading,
    onSubmit,
    onCancel,
}) {

    const [profesionales, setProfesionales] = useState([]);

    const [form, setForm] = useState({
        profesionalId:
            profesionalId ||
            initialData?.profesionalId?._id || "",
        diaSemana:
            initialData?.diaSemana ?? "",
        horaInicio:
            initialData?.horaInicio || "",
        horaFin:
            initialData?.horaFin || "",
        activo:
            initialData?.activo ?? true,
    });

    useEffect(() => {
        if (profesionalId) return;
        async function loadProfesionales() {
            try {
                const response =
                    await ProfesionalService.getAll();
                setProfesionales(response.payload);
            } catch (error) {
                console.error(error);
            }
        }
        loadProfesionales();
    }, [profesionalId]);

    function handleChange(e) {

        const { name, value, type, checked } = e.target;

        setForm(prev => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? checked
                    : value,
        }));

    }

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit({
            profesionalId: form.profesionalId,
            diasSemana: [Number(form.diaSemana)],
            horaInicio: form.horaInicio,
            horaFin: form.horaFin,
            activo: form.activo,
        });
    }

    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-6" >
            
            {!profesionalId && (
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
            )}

            <div>
                <label className="block mb-2 font-medium">
                    Día
                </label>
                <select
                    name="diaSemana"
                    value={form.diaSemana}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                    required
                >
                    <option value="">
                        Seleccionar día...
                    </option>
                    {DIAS_SEMANA.map((dia, index) => (
                        <option
                            key={index}
                            value={index}
                        >
                            {dia}
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid grid-cols-2 gap-4">

                <div>
                    <label className="block mb-2 font-medium">
                        Hora de inicio
                    </label>
                    <input
                        type="time"
                        name="horaInicio"
                        value={form.horaInicio}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Hora de fin
                    </label>
                    <input
                        type="time"
                        name="horaFin"
                        value={form.horaFin}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                    />
                </div>
            </div>

            <label className="flex items-center gap-3">
                <input
                    type="checkbox"
                    name="activo"
                    checked={form.activo}
                    onChange={handleChange}
                />
                <span>Horario activo</span>
            </label>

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

export default HorarioForm;