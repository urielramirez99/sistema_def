import { useState } from "react";

import Button from "@/components/ui/Button";

function UserForm({
    initialData = null,
    loading,
    onSubmit,
    onCancel
}) {
    const [form, setForm] = useState({
        nombre: initialData?.nombre || "",
        apellido: initialData?.apellido || "",
        email: initialData?.email || "",
        telefono: initialData?.telefono || "",
        rol: initialData?.rol || "recepcionista",
        password: "",
        confirmPassword: ""
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (!initialData) {
            if (form.password !== form.confirmPassword) {
                alert("Las contraseñas no coinciden");
                return;
            }
        }
        const data = { ...form };
        delete data.confirmPassword;
        if (initialData && data.password === "") {
            delete data.password;
        }
        onSubmit(data);
        }

    return (
        <form
            onSubmit={handleSubmit}
            className="space-y-6"
        >
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block mb-2 font-medium">
                        Nombre
                    </label>
                    <input
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Apellido
                    </label>
                    <input
                        name="apellido"
                        value={form.apellido}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                    />
                </div>
            </div>

            <div>
                <label className="block mb-2 font-medium">
                    Email
                </label>
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border rounded-lg px-3 py-2"
                    required
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block mb-2 font-medium">
                        Teléfono
                    </label>
                    <input
                        name="telefono"
                        value={form.telefono}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2"
                        required
                    />
                </div>

                <div>
                    <label className="block mb-2 font-medium">
                        Rol
                    </label>
                    <select
                        name="rol"
                        value={form.rol}
                        onChange={handleChange}
                        className="w-full border rounded-lg px-3 py-2"
                    >
                        <option value="admin">
                            Administrador
                        </option>
                        <option value="recepcionista">
                            Recepcionista
                        </option>
                        <option value="profesional">
                            Profesional
                        </option>
                    </select>
                </div>
            </div>
            {!initialData && (
                <>
                    <div>
                        <label className="block mb-2 font-medium">
                            Contraseña
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-3 py-2"
                            required
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">
                            Confirmar contraseña
                        </label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            className="w-full border rounded-lg px-3 py-2"
                            required
                        />
                    </div>
                </>
            )}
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

export default UserForm;