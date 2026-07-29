import { useEffect, useState } from "react";

import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/common/PageHeader";
import SearchInput from "@/components/common/SearchInput";
import ConfirmDialog from "@/components/common/ConfirmDialog";

import HorariosTable from "@/components/horarios/HorariosTable";
import HorarioDetailModal from "@/components/horarios/HorarioDetailModal";
import HorarioFormModal from "@/components/horarios/HorarioFormModal";

import HorarioService from "@/services/horario.service";

import { useToast } from "@/context/ToastContext";
import { getNombreDia } from "@/utils/dias";

function HorariosPage() {
    const [horarios, setHorarios] = useState([]);
    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [horarioSeleccionado, setHorarioSeleccionado] = useState(null);

    const [openDetail, setOpenDetail] = useState(false);
    const [openForm, setOpenForm] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);

    const [loadingDelete, setLoadingDelete] = useState(false);
    const { showToast } = useToast();

    async function loadHorarios() {
        try {
            setLoading(true);
            const response =
                await HorarioService.getAll();
            setHorarios(response.payload);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    function handleView(horario) {
        setHorarioSeleccionado(horario);
        setOpenDetail(true);
    }

    function handleCreate() {
        setHorarioSeleccionado(null);
        setOpenForm(true);
    }

    function handleEdit(horario) {
        setHorarioSeleccionado(horario);
        setOpenForm(true);
    }

    function handleOpenDelete(horario) {
        setHorarioSeleccionado(horario);
        setOpenDelete(true);
    }

    async function handleDelete() {
        try {
            setLoadingDelete(true);
            await HorarioService.remove(
                horarioSeleccionado._id
            );
            showToast(
                "Horario eliminado correctamente",
                "success"
            );
            loadHorarios();
            setOpenDelete(false);
        } catch (error) {
            console.error(error);
            showToast(
                "Error al eliminar el horario",
                "error"
            );
        } finally {
            setLoadingDelete(false);
        }
    }

    useEffect(() => {
        loadHorarios();
    }, []);
    if (loading) {
        return (
            <Layout>
                Cargando horarios...
            </Layout>
        );
    }

    const horariosFiltrados = horarios.filter(horario => {
        const texto = search.toLowerCase();
        return (
            horario.profesionalId.userId.nombre
                ?.toLowerCase()
                .includes(texto)
            ||
            horario.profesionalId.userId.apellido
                ?.toLowerCase()
                .includes(texto)
            ||
            getNombreDia(horario.diaSemana)
                .toLowerCase()
                .includes(texto)
            ||
            horario.horaInicio
                ?.includes(texto)
            ||
            horario.horaFin
                ?.includes(texto)
        );
    });

    return (
        <Layout>
            <div className="space-y-6">
                <PageHeader
                    title="Horarios Laborales"
                    subtitle="Administración de horarios"
                    actionLabel="+ Nuevo Horario"
                    onAction={handleCreate}
                />

                <SearchInput
                    value={search}
                    onChange={setSearch}
                    placeholder="Buscar horario..."
                />

                <HorariosTable
                    horarios={horariosFiltrados}
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleOpenDelete}
                />

                <HorarioDetailModal
                    open={openDetail}
                    onOpenChange={setOpenDetail}
                    horario={horarioSeleccionado}
                />

                <HorarioFormModal
                    open={openForm}
                    onOpenChange={setOpenForm}
                    horario={horarioSeleccionado}
                    onSuccess={loadHorarios}
                />

                <ConfirmDialog
                    open={openDelete}
                    onClose={() => setOpenDelete(false)}
                    onConfirm={handleDelete}
                    loading={loadingDelete}
                    title="Eliminar horario"
                    description={`¿Deseas eliminar el horario de
                                    ${horarioSeleccionado?.profesionalId?.userId?.nombre}
                                    ${horarioSeleccionado?.profesionalId?.userId?.apellido} del día
                                    ${horarioSeleccionado
                                    ? getNombreDia(horarioSeleccionado.diaSemana)
                                    : ""}
                                    ? Esta acción no se puede deshacer.`}
                    confirmText="Eliminar"
                    danger
                />
            </div>
        </Layout>
    );

}

export default HorariosPage;