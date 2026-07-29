import { useState } from "react";

import Button from "@/components/ui/Button";

function TratamientoForm({
    initialData = null,
    loading,
    onSubmit,
    onCancel,
}) {
    const [form, setForm] = useState({
        nombre: initialData?.nombre || "",
        precio: initialData?.precio || "",
        duracionMinutos: initialData?.duracionMinutos || "",
        sesionesRecomendadas:
            initialData?.sesionesRecomendadas || "",
        descripcion: initialData?.descripcion || "",
        activo: initialData?.activo ?? true,
    });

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
            ...form,
            precio: Number(form.precio),
            duracionMinutos: Number(form.duracionMinutos),
            sesionesRecomendadas: Number(
                form.sesionesRecomendadas
            ),
        });
    }

    return (

        <form
            onSubmit={handleSubmit}
            className="space-y-5"
        >

            <div>
                <label className="block mb-2 font-medium">
                    Nombre
                </label>
                <input
                    type="text"
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                    required
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block mb-2 font-medium">
                        Precio
                    </label>
                    <input
                        type="number"
                        name="precio"
                        value={form.precio}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2"
                        min="0"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Duración (min)
                    </label>
                    <input
                        type="number"
                        name="duracionMinutos"
                        value={form.duracionMinutos}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2"
                        min="1"
                        required
                    />
                </div>
            </div>

            <div>
                <label className="block mb-2 font-medium">
                    Sesiones recomendadas
                </label>
                <input
                    type="number"
                    name="sesionesRecomendadas"
                    value={form.sesionesRecomendadas}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                    min="1"
                    required
                />
            </div>

            <div>
                <label className="block mb-2 font-medium">
                    Descripción
                </label>

                <textarea
                    name="descripcion"
                    value={form.descripcion}
                    onChange={handleChange}
                    rows={4}
                    className="w-full border rounded-lg px-3 py-2 resize-none"
                />
            </div>

            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    name="activo"
                    checked={form.activo}
                    onChange={handleChange}
                />
                <label>
                    Tratamiento activo
                </label>
            </div>

            <div className="flex justify-end gap-3 pt-4">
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

export default TratamientoForm;