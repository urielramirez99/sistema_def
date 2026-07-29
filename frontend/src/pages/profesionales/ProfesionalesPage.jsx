import { useEffect, useState } from "react";
import { useToast } from "@/context/ToastContext";
import { useNavigate } from "react-router-dom";

import ConfirmDialog from "@/components/common/ConfirmDialog";

import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/common/PageHeader";
import SearchInput from "@/components/common/SearchInput";
import ProfesionalesTable from "@/components/profesionales/ProfesionalesTable";

import ProfesionalService from "@/services/profesional.service";
import ProfesionalDetailModal from "../../components/profesionales/ProfesionalDetailModal";
import ProfesionalFormModal from "@/components/profesionales/ProfesionalFormModal";

function ProfesionalesPage() {

    const navigate = useNavigate();
    const [profesionales, setProfesionales] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [profesionalSeleccionado, setProfesionalSeleccionado] = useState(null);
    const [openDetail, setOpenDetail] = useState(false);
    const [openForm, setOpenForm] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [loadingDelete, setLoadingDelete] = useState(false);

    async function loadProfesionales() {
        try {
            setLoading(true);
            const response = await ProfesionalService.getAll();
            setProfesionales(response.payload);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    const { showToast } = useToast();

    function handleOpenDelete(profesional) {
    setProfesionalSeleccionado(profesional);
    setOpenDelete(true);
    }

    async function handleDelete() {
    try {
        setLoadingDelete(true);
        await ProfesionalService.remove(
            profesionalSeleccionado._id
        );
        showToast(
            "Profesional eliminado correctamente",
            "success"
        );
        loadProfesionales();
        setOpenDelete(false);
    } catch (error) {
        console.error(error);
        showToast(
            "Error al eliminar el profesional",
            "error"
        );
    } finally {
        setLoadingDelete(false);
    }
    }

    function handleView(profesional) {
        setProfesionalSeleccionado(profesional);
        setOpenDetail(true);
    }

    function handleCreate() {
        setProfesionalSeleccionado(null);
        setOpenForm(true);
    }

    function handleEdit(profesional) {
        setProfesionalSeleccionado(profesional);
        setOpenForm(true);
    }

    function handleHorarios(profesional) {
    navigate(`/profesionales/${profesional._id}/horarios`);
    }

    const profesionalesFiltrados = profesionales.filter((profesional) => {
    const texto = search.toLowerCase();
        return (
        profesional.userId.nombre
            ?.toLowerCase()
            .includes(texto) ||
        profesional.userId.apellido
            ?.toLowerCase()
            .includes(texto) ||
        profesional.userId.email
            ?.toLowerCase()
            .includes(texto) ||
        profesional.userId.telefono
            ?.includes(texto)
        );
    });

    useEffect(() => {
        loadProfesionales();
    }, []);
    if (loading) {
        return (
            <Layout>
                Cargando profesionales...
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="space-y-6">
                <PageHeader
                    title="Profesionales"
                    subtitle="Administración de profesionales"
                    actionLabel="+ Nuevo Profesional"
                    onAction={handleCreate}
                />

                <SearchInput
                    value={search}
                    onChange={setSearch}
                    placeholder="Buscar profesional..."
                />

                <ProfesionalesTable
                    profesionales={profesionalesFiltrados}
                    onView={handleView}
                    onEdit={handleEdit}
                    onHorarios={handleHorarios}
                    onDelete={handleOpenDelete}
                />

                <ProfesionalDetailModal
                    open={openDetail}
                    onOpenChange={setOpenDetail}
                    profesional={profesionalSeleccionado}
                />

                <ProfesionalFormModal
                    open={openForm}
                    onOpenChange={setOpenForm}
                    profesional={profesionalSeleccionado}
                    onSuccess={loadProfesionales}
                />

                <ConfirmDialog
                    open={openDelete}
                    onClose={() => setOpenDelete(false)}
                    onConfirm={handleDelete}
                    loading={loadingDelete}
                    title="Eliminar profesional"
                    description={`¿Deseas eliminar a ${profesionalSeleccionado?.userId?.nombre} ${profesionalSeleccionado?.userId?.apellido}? Esta acción no se puede deshacer.`}
                    confirmText="Eliminar"
                    danger
                />

            </div>

        </Layout>

    );

}

export default ProfesionalesPage;