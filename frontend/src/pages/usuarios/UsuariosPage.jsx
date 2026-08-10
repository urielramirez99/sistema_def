import { useEffect, useState } from "react";
import {Eye,Pencil,Trash2} from "lucide-react";
import StatusBadge from "@/components/common/StatusBadge";
import Layout from "@/components/layout/Layout";

import UsersHeader from "@/components/users/UsersHeader";
import UsersToolbar from "@/components/users/UsersToolbar";
import UserFormModal from "@/components/users/UserFormModal";
import UserDetailModal from "@/components/users/UserDetailModal";
import ConfirmModal from "@/components/common/ConfirmModal";
import UsersStats from "@/components/users/UsersStats";
import UsersPagination from "@/components/users/UsersPagination";
import DataTable from "@/components/common/DataTable";

import UserService from "@/services/user.service";

function UsuariosPage() {
    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState(null);
    const [editingUser, setEditingUser] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [detailOpen, setDetailOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);
    // Busqueda y filtros
    const [search, setSearch] = useState("");
    const [rol, setRol] = useState("");
    const [estado, setEstado] = useState("");
    const [page, setPage] = useState(1);
    const [sortBy, setSortBy] = useState("apellido");
    const [sortOrder, setSortOrder] = useState("asc");
    const PAGE_SIZE = 10;
    
    async function loadUsuarios() {
        try {
            setLoading(true);
            const response =
                await UserService.getAll();
            setUsuarios(response.payload);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        loadUsuarios();
    }, []);
    useEffect(() => {
    setPage(1);
}, [search, rol, estado]);
    // ===========================
    // FILTROS
    // ===========================

    const usuariosFiltrados = usuarios.filter((usuario) => {
        const texto =
            `${usuario.nombre} ${usuario.apellido} ${usuario.email}`
                .toLowerCase();
        const coincideBusqueda =
            texto.includes(search.toLowerCase());
        const coincideRol =
            !rol ||
            usuario.rol === rol;
        const coincideEstado =
            !estado ||
            (estado === "activo" && usuario.activo) ||
            (estado === "inactivo" && !usuario.activo);
        return (
            coincideBusqueda &&
            coincideRol &&
            coincideEstado
        );
    });

    const usuariosOrdenados = [...usuariosFiltrados].sort((a, b) => {
    const valorA = a[sortBy] ?? "";
    const valorB = b[sortBy] ?? "";
    if (typeof valorA === "string") {
        return sortOrder === "asc"
            ? valorA.localeCompare(valorB)
            : valorB.localeCompare(valorA);
    }
    return sortOrder === "asc"
        ? valorA - valorB
        : valorB - valorA;
    });

    const totalPages = Math.ceil(
    usuariosOrdenados.length / PAGE_SIZE
    );
    const usuariosPagina = usuariosOrdenados.slice(
        (page - 1) * PAGE_SIZE,
        page * PAGE_SIZE
    );

    // ===========================
    // NUEVO
    // ===========================

    function handleNew() {
        setEditingUser(null);
        setFormOpen(true);
    }

    // ===========================
    // EDITAR
    // ===========================

    function handleEdit(usuario) {
        setEditingUser(usuario);
        setFormOpen(true);
    }

    // ===========================
    // DETALLE
    // ===========================

    function handleView(usuario) {
        setSelectedUser(usuario);
        setDetailOpen(true);
    }

    // ===========================
    // ELIMINAR
    // ===========================

    function handleDelete(usuario) {
        setUsuarioAEliminar(usuario);
        setDeleteModalOpen(true);
    }

    async function confirmarEliminar() {
        try {
            await UserService.softDelete(
                usuarioAEliminar._id
            );
            await loadUsuarios();
        } catch (error) {
            console.error(error);
        } finally {
            setDeleteModalOpen(false);
            setUsuarioAEliminar(null);
        }
    }

    // ===========================
    // GUARDAR
    // ===========================
    async function handleSubmit(data) {
        try {
            if (editingUser) {
                await UserService.update(
                    editingUser._id,
                    data
                );
            } else {
                await UserService.create(data);
            }
            setFormOpen(false);
            setEditingUser(null);
            await loadUsuarios();
        } catch (error) {
            console.error(error);
        }
    }

    const columns = [
    {
        key: "usuario",
        label: "Usuario",
        render: (u) => (
            <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
                    {u.nombre[0]}
                    {u.apellido[0]}
                </div>
                <div>
                    <p className="font-semibold">
                        {u.nombre} {u.apellido}
                    </p>
                    <p className="text-sm text-gray-500">
                        ID: {u._id.slice(-6)}
                    </p>
                </div>
            </div>
        )
    },
    {
        key: "email",
        label: "Email"
    },
    {
        key: "telefono",
        label: "Teléfono"
    },
    {
        key: "rol",
        label: "Rol",
        render: (u) => (
            <StatusBadge rol={u.rol}/>
        )
    },
    {
        key: "activo",
        label: "Estado",
        render: (u) => (
            <StatusBadge activo={u.activo}/>
        )
    }
    ];

    return (
        <Layout>
            <div className="space-y-6">
                <UsersHeader
                    onNew={handleNew}
                />

                <UsersToolbar
                    search={search}
                    onSearchChange={setSearch}
                    rol={rol}
                    onRolChange={setRol}
                    estado={estado}
                    onEstadoChange={setEstado}
                />

                <UsersStats
                    usuarios={usuariosFiltrados}
                />

                <DataTable
                    columns={columns}
                    data={usuariosPagina}
                    loading={loading}
                    actions={[
                        {
                        icon: Eye,
                        onClick: handleView
                        },
                        {
                        icon: Pencil,
                        onClick: handleEdit
                        },
                        {
                        icon: Trash2,
                        danger: true,
                        onClick: handleDelete
                        }
                        ]}
                />

                <UsersPagination
                    page={page}
                    totalPages={totalPages}
                    onChange={setPage}
                />
            </div>

            <UserFormModal
                open={formOpen}
                usuario={editingUser}
                onClose={() => {
                    setFormOpen(false);
                    setEditingUser(null);
                }}
                onSubmit={handleSubmit}
            />

            <UserDetailModal
                open={detailOpen}
                usuario={selectedUser}
                onClose={() => {
                    setDetailOpen(false);
                    setSelectedUser(null);
                }}
            />

            <ConfirmModal
                open={deleteModalOpen}
                title="Eliminar usuario"
                message={
                    usuarioAEliminar
                        ? `¿Seguro que deseas eliminar a ${usuarioAEliminar.nombre} ${usuarioAEliminar.apellido}?`
                        : ""
                }
                confirmText="Eliminar"
                cancelText="Cancelar"
                onConfirm={confirmarEliminar}
                onCancel={() => {
                    setDeleteModalOpen(false);
                    setUsuarioAEliminar(null);
                }}
            />

        </Layout>
    );
}

export default UsuariosPage;