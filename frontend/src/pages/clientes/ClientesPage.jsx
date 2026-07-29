import { useEffect, useState } from "react";

import Layout from "@/components/layout/Layout";
import Button from "@/components/ui/Button";
import SearchInput from "../../components/common/SearchInput";

import ClienteService from "@/services/cliente.service";

import PageHeader from "@/components/common/PageHeader";
import { useToast } from "@/context/ToastContext";
import ClientesTable from "@/components/clientes/ClientesTable";
import ClienteDetailModal from "@/components/clientes/ClienteDetailModal";
import ClienteFormModal from "@/components/clientes/ClienteFormModal";
import ConfirmDialog from "@/components/common/ConfirmDialog";

function ClientesPage() {

    const [clientes, setClientes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [clienteSeleccionado, setClienteSeleccionado] = useState(null);
    const [openDetail, setOpenDetail] = useState(false);
    const [openForm, setOpenForm] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [search, setSearch] = useState("");
    const [loadingDelete, setLoadingDelete] = useState(false);
    const { showToast } = useToast();

    const columns = [
    {
        key: "nombre",
        label: "Nombre",
        render: (cliente) =>
            `${cliente.nombre} ${cliente.apellido}`,
    },
    {
        key: "dni",
        label: "DNI",
    },
    {
        key: "telefono",
        label: "Teléfono",
    },
    {
        key: "email",
        label: "Email",
    },
];

    async function loadClientes() {
        try {
            setLoading(true);
            const response = await ClienteService.getAll();
            setClientes(response.payload);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    async function handleView(cliente) {
    setClienteSeleccionado(cliente);
    setOpenDetail(true);
    }

    function handleCreate() {
    setClienteSeleccionado(null);
    setOpenForm(true);
    }

    function handleEdit(cliente) {
    setClienteSeleccionado(cliente);
    setOpenForm(true);
    }

    async function handleDelete() {
    try {
        setLoadingDelete(true);
        await ClienteService.remove(
            clienteSeleccionado._id
        );
        showToast(
            "Cliente eliminado correctamente",
            "success"
        );
        loadClientes();
        setOpenDelete(false);
    } catch (error) {
        console.error(error);
        showToast(
            "Error al eliminar el cliente",
            "error"
        );
    } finally {
        setLoadingDelete(false);
    }
    }

    function handleOpenDelete(cliente) {
    setClienteSeleccionado(cliente);
    setOpenDelete(true);
    }

    useEffect(() => {
        loadClientes()
    }, []);
    if (loading) {
        return (
            <Layout>
                Cargando clientes...
            </Layout>
        );
    }

    const clientesFiltrados = clientes.filter((cliente) => {
    const texto = search.toLowerCase();
    return (
        cliente.nombre?.toLowerCase().includes(texto) ||
        cliente.apellido?.toLowerCase().includes(texto) ||
        cliente.email?.toLowerCase().includes(texto) ||
        cliente.telefono?.includes(texto) ||
        cliente.dni?.includes(texto)
    );
    });

    return(
        <Layout>
            <div className="space-y-6">
                
                <PageHeader
                    title="Clientes"
                    subtitle="Administración de clientes registrados"
                    actionLabel="+ Nuevo Cliente"
                    onAction={handleCreate}
                />

                <SearchInput
                    value={search}
                    onChange={setSearch}
                    placeholder="Buscar cliente..."
                />

                <ClientesTable
                    clientes={clientesFiltrados}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleOpenDelete}
                />

                <ClienteDetailModal
                    open={openDetail}
                    onOpenChange={setOpenDetail}
                    cliente={clienteSeleccionado}
                />

                <ClienteFormModal
                    open={openForm}
                    onOpenChange={setOpenForm}
                    cliente={clienteSeleccionado}
                    onSuccess={loadClientes}
                />

                <ConfirmDialog
                    open={openDelete}
                    onClose={() => setOpenDelete(false)}
                    onConfirm={handleDelete}
                    loading={loadingDelete}
                    title="Eliminar cliente"
                    description={`¿Deseas eliminar a ${clienteSeleccionado?.nombre} ${clienteSeleccionado?.apellido}? Esta acción no se puede deshacer.`}
                    confirmText="Eliminar"
                    danger
                />

            </div>
        </Layout>
    )
    }

export default ClientesPage;