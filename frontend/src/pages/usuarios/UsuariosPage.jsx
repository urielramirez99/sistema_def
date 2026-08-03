import { useEffect, useState } from "react";

import Layout from "@/components/layout/Layout";

import UsersHeader from "@/components/users/UsersHeader";
import UsersTable from "@/components/users/UsersTable";
import UserFormModal from "@/components/users/UserFormModal";
import UserDetailModal from "@/components/users/UserDetailModal";
import ConfirmModal from "@/components/common/ConfirmModal";

import UserService from "@/services/user.service";

function UsuariosPage() {

    const [usuarios, setUsuarios] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState(null);
    const [formOpen, setFormOpen] = useState(false);
    const [detailOpen, setDetailOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [usuarioAEliminar, setUsuarioAEliminar] = useState(null);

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

    // ------------------------
    // NUEVO USUARIO
    // ------------------------

    function handleNew() {
        setEditingUser(null);
        setFormOpen(true);
    }

    // ------------------------
    // EDITAR
    // ------------------------

    function handleEdit(usuario) {
        setEditingUser(usuario);
        setFormOpen(true);
    }

    // ------------------------
    // VER DETALLE
    // ------------------------

    function handleView(usuario) {
        setSelectedUser(usuario);
        setDetailOpen(true);
    }

    // ------------------------
    // ELIMINAR
    // ------------------------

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
    // ------------------------
    // GUARDAR
    // ------------------------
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
            loadUsuarios();
        } catch (error) {
            console.error(error);
        }
    }
    return (
        <Layout>

            <div className="space-y-6">
                <UsersHeader
                    onNew={handleNew}
                />

                <UsersTable
                    usuarios={usuarios}
                    loading={loading}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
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