import { useEffect, useState } from "react";

import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/common/PageHeader";
import SearchInput from "@/components/common/SearchInput";
import ConfirmDialog from "@/components/common/ConfirmDialog";

import TratamientosTable from "@/components/tratamientos/TratamientosTable";
import TratamientoDetailModal from "@/components/tratamientos/TratamientoDetailModal";
import TratamientoFormModal from "@/components/tratamientos/TratamientoFormModal";

import TratamientoService from "@/services/tratamiento.service";

import { useToast } from "@/context/ToastContext";

function TratamientosPage() {

    const [tratamientos, setTratamientos] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [tratamientoSeleccionado, setTratamientoSeleccionado] = useState(null);

    const [openDetail, setOpenDetail] = useState(false);
    const [openForm, setOpenForm] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);

    const [loadingDelete, setLoadingDelete] = useState(false);

    const { showToast } = useToast();

    async function loadTratamientos() {
        try {
            setLoading(true);
            const response =
                await TratamientoService.getAll();
            setTratamientos(response.payload);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    function handleView(tratamiento) {
        setTratamientoSeleccionado(tratamiento);
        setOpenDetail(true);
    }

    function handleCreate() {
        setTratamientoSeleccionado(null);
        setOpenForm(true);
    }

    function handleEdit(tratamiento) {
        setTratamientoSeleccionado(tratamiento);
        setOpenForm(true);
    }

    function handleOpenDelete(tratamiento) {
        setTratamientoSeleccionado(tratamiento);
        setOpenDelete(true);
    }

    async function handleDelete() {
        try {
            setLoadingDelete(true);
            await TratamientoService.remove(
                tratamientoSeleccionado._id
            );
            showToast(
                "Tratamiento eliminado correctamente",
                "success"
            );
            loadTratamientos();
            setOpenDelete(false);
        } catch (error) {
            console.error(error);
            showToast(
                "Error al eliminar el tratamiento",
                "error"
            );
        } finally {
            setLoadingDelete(false);
        }
    }

    useEffect(() => {
        loadTratamientos();
    }, []);

    if (loading) {
        return (
            <Layout>
                Cargando tratamientos...
            </Layout>
        );
    }

    const tratamientosFiltrados =
        tratamientos.filter(tratamiento => {
            const texto = search.toLowerCase();
            return (
                tratamiento.nombre
                    ?.toLowerCase()
                    .includes(texto)
                ||
                tratamiento.descripcion
                    ?.toLowerCase()
                    .includes(texto)
            );
        });

    return (
        <Layout>

            <div className="space-y-6">
                <PageHeader
                    title="Tratamientos"
                    subtitle="Administración de tratamientos"
                    actionLabel="+ Nuevo Tratamiento"
                    onAction={handleCreate}
                />

                <SearchInput
                    value={search}
                    onChange={setSearch}
                    placeholder="Buscar tratamiento..."
                />

                <TratamientosTable
                    tratamientos={tratamientosFiltrados}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleOpenDelete}
                />

                <TratamientoDetailModal
                    open={openDetail}
                    onOpenChange={setOpenDetail}
                    tratamiento={tratamientoSeleccionado}
                />

                <TratamientoFormModal
                    open={openForm}
                    onOpenChange={setOpenForm}
                    tratamiento={tratamientoSeleccionado}
                    onSuccess={loadTratamientos}
                />

                <ConfirmDialog
                    open={openDelete}
                    onClose={() => setOpenDelete(false)}
                    onConfirm={handleDelete}
                    loading={loadingDelete}
                    title="Eliminar tratamiento"
                    description={`¿Deseas eliminar el tratamiento "${tratamientoSeleccionado?.nombre}"? Esta acción no se puede deshacer.`}
                    confirmText="Eliminar"
                    danger
                />
            </div>
        </Layout>
    );
}

export default TratamientosPage;