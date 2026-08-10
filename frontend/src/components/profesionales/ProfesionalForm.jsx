import { useEffect, useState } from "react";

import Button from "@/components/ui/Button";

import UserService from "@/services/user.service";
import TratamientoService from "@/services/tratamiento.service";

function ProfesionalForm({
    initialData = null,
    loading,
    onSubmit,
    onCancel,
}) {
    const [usuarios, setUsuarios] = useState([]);
    const [tratamientos, setTratamientos] = useState([]);

    const [form, setForm] = useState({
        userId: initialData?.userId?._id || "",
        especialidades:
            initialData?.especialidades?.map(
                t => t._id
            ) || [],
        colorCalendario:
            initialData?.colorCalendario || "#FF69B4",
    }); 
        useEffect(() => {
            async function loadData() {
                try {
                    const [usuariosRes, tratamientosRes] =
                    await Promise.all([
                        UserService.getAll(),
                        TratamientoService.getAll(),
                    ]);
                    let usuarios = usuariosRes.payload.filter(
                    usuario =>
                        usuario.rol === "profesional" &&
                        usuario.activo);
                    if (
                    initialData?.userId &&
                    !usuarios.some(
                        u => u._id === initialData.userId._id)
                    ){
                    usuarios = [
                        initialData.userId,
                        ...usuarios,
                    ];
                    }
                setUsuarios(usuarios);
                setTratamientos(tratamientosRes.payload);
            } catch (error) {
                console.error(error);
            }
            }
            loadData();
            }, [initialData]);
    
    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value,
        }));
        }

    function handleEspecialidad(id) {
        setForm(prev => ({
            ...prev,
            especialidades:
                prev.especialidades.includes(id)
                    ? prev.especialidades.filter(
                        item => item !== id
                    )
                    : [
                        ...prev.especialidades,
                        id,
                    ],
        }));
    }    

    function handleSubmit(e) {
        e.preventDefault();
        onSubmit(form);
    }

    return (
    <form
        onSubmit={handleSubmit}
        className="space-y-6"
    >
    <div>
        <label className="block mb-2 font-medium">
        Usuario
        </label>

        <select
            name="userId"
            value={form.userId}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2"
            required
        >
            <option value="">
                Seleccionar usuario...
            </option>
            {usuarios.map(usuario => (
            <option
                key={usuario._id}
                value={usuario._id}
            >
                {usuario.nombre} {usuario.apellido}
            </option>
            ))}
        </select>
    </div>

    <div>
        <label className="block mb-3 font-medium">
            Especialidades
        </label>
        <div className="grid grid-cols-2 gap-3">
            {tratamientos.map(tratamiento => (
            <label
                key={tratamiento._id}
                className="flex items-center gap-2 border rounded-lg p-3 hover:bg-gray-50 cursor-pointer"
            >
                <input
                    type="checkbox"
                    checked={form.especialidades.includes(
                        tratamiento._id
                    )}
                    onChange={() =>
                        handleEspecialidad(
                            tratamiento._id
                        )
                    }
                />
                <span>
                    {tratamiento.nombre}
                </span>
            </label>
            ))}
        </div>
    </div>    

    <div>
        <label className="block mb-2 font-medium">
            Color del calendario
        </label>

        <div className="flex items-center gap-4">
            <input
                type="color"
                name="colorCalendario"
                value={form.colorCalendario}
                onChange={handleChange}
                className="w-16 h-10 border rounded cursor-pointer"
            />
            <span className="text-gray-600">
                {form.colorCalendario}
            </span>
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

export default ProfesionalForm;


