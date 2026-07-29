import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/common/PageHeader";
import SearchInput from "@/components/common/SearchInput";
import ConfirmDialog from "@/components/common/ConfirmDialog";

import HorariosTable from "@/components/horarios/HorariosTable";
import HorarioDetailModal from "@/components/horarios/HorarioDetailModal";
import HorarioFormModal from "@/components/horarios/HorarioFormModal";

import HorarioService from "@/services/horario.service";
import ProfesionalService from "@/services/profesional.service";

import { useToast } from "@/context/ToastContext";
import { getNombreDia } from "@/utils/dias";

function HorariosProfesionalPage() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [profesional, setProfesional] = useState(null);
    const [horarios, setHorarios] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [horarioSeleccionado, setHorarioSeleccionado] = useState(null);

    const [openDetail, setOpenDetail] = useState(false);
    const [openForm, setOpenForm] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);

    const [loadingDelete, setLoadingDelete] = useState(false);

    const { showToast } = useToast();

    async function loadData() {
        try {
            setLoading(true);
            const [profesionalRes, horariosRes] =
                await Promise.all([
                    ProfesionalService.getById(id),
                    HorarioService.getByProfesional(id),
                ]);
                console.log("Profesional:", profesionalRes.payload);
                console.log("Horarios:", horariosRes.payload);
            setProfesional(profesionalRes.payload);
            setHorarios(horariosRes.payload);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadData();
    }, [id]);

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

            loadData();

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
            getNombreDia(horario.diaSemana)
                .toLowerCase()
                .includes(texto)
            ||
            horario.horaInicio.includes(texto)
            ||
            horario.horaFin.includes(texto)
        );

    });

    return (

        <Layout>

            <div className="space-y-6">

                <button
                    onClick={() => navigate("/profesionales")}
                    className="text-pink-600 hover:underline"
                >
                    ← Volver a Profesionales
                </button>

                <PageHeader
                    title={`${profesional.userId.nombre} ${profesional.userId.apellido}`}
                    subtitle="Horarios laborales"
                    actionLabel="+ Nuevo horario"
                    onAction={handleCreate}
                />

                <SearchInput
                    value={search}
                    onChange={setSearch}
                    placeholder="Buscar día u horario..."
                />

                <HorariosTable
                    horarios={horariosFiltrados}
                    hideProfesional
                    onView={handleView}
                    onEdit={handleEdit}
                    onDelete={handleOpenDelete}
                />

                <HorarioDetailModal
                    open={openDetail}
                    onOpenChange={setOpenDetail}
                    horario={horarioSeleccionado}
                    hideProfesional
                />

                <HorarioFormModal
                    open={openForm}
                    onOpenChange={setOpenForm}
                    horario={horarioSeleccionado}
                    profesionalId={id}
                    onSuccess={loadData}
                />

                <ConfirmDialog
                    open={openDelete}
                    onClose={() => setOpenDelete(false)}
                    onConfirm={handleDelete}
                    loading={loadingDelete}
                    title="Eliminar horario"
                    description={`¿Deseas eliminar el horario del día ${horarioSeleccionado ? getNombreDia(horarioSeleccionado.diaSemana) : ""}?`}
                    confirmText="Eliminar"
                    danger
                />

            </div>

        </Layout>

    );
}

export default HorariosProfesionalPage;