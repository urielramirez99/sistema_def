import { useEffect, useState } from "react";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";

function ClienteForm({
    initialData = null,
    onSubmit,
    onCancel,
    loading = false,
}) {
    const [form, setForm] = useState({
        nombre: "",
        apellido: "",
        dni: "",
        telefono: "",
        email: "",
        direccion: "",
    });
    useEffect(() => {
        if (initialData) {
            setForm({
                nombre: initialData.nombre || "",
                apellido: initialData.apellido || "",
                dni: initialData.dni || "",
                telefono: initialData.telefono || "",
                email: initialData.email || "",
                direccion: initialData.direccion || "",
            });

        }
    }, [initialData]);

    function handleChange(e) {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit(form);
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-5"
        >
            <div className="grid grid-cols-2 gap-4">
                <Input
                    label="Nombre"
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Apellido"
                    name="apellido"
                    value={form.apellido}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="DNI"
                    name="dni"
                    value={form.dni}
                    onChange={handleChange}
                    required
                />

                <Input
                    label="Teléfono"
                    name="telefono"
                    value={form.telefono}
                    onChange={handleChange}
                />

                <div className="col-span-2">

                    <Input
                        label="Email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                    />

                </div>

                <div className="col-span-2">

                    <Input
                        label="Dirección"
                        name="direccion"
                        value={form.direccion}
                        onChange={handleChange}
                    />

                </div>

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

export default ClienteForm;