import SearchInput from "@/components/common/SearchInput";

function UsersToolbar({
    search,
    onSearchChange,
    rol,
    onRolChange,
    estado,
    onEstadoChange
}) {
    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 gap-3">
                <SearchInput
                    placeholder="Buscar usuario..."
                    value={search}
                    onChange={onSearchChange}
                />
                <select
                    value={rol}
                    onChange={(e) =>
                        onRolChange(e.target.value)
                    }
                    className="rounded-lg border px-3 py-2"
                >
                    <option value="">
                        Todos los roles
                    </option>
                    <option value="admin">
                        Admin
                    </option>
                    <option value="profesional">
                        Profesional
                    </option>
                    <option value="recepcionista">
                        Recepcionista
                    </option>
                </select>
                <select
                    value={estado}
                    onChange={(e) =>
                        onEstadoChange(e.target.value)
                    }
                    className="rounded-lg border px-3 py-2"
                >
                    <option value="">
                        Todos
                    </option>
                    <option value="activo">
                        Activos
                    </option>
                    <option value="inactivo">
                        Inactivos
                    </option>
                </select>
            </div>
        </div>
    );
}

export default UsersToolbar;