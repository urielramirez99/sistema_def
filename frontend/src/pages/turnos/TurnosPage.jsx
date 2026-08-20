import { useEffect, useState } from "react";
import { useToast } from "@/context/ToastContext";
import { useAuth } from "@/context/AuthContext";

import turnoService from "../../services/turno.service.js";
import Layout from "@/components/layout/Layout";
import PageHeader from "@/components/common/PageHeader";
import SearchInput from "@/components/common/SearchInput";
import ConfirmDialog from "@/components/common/ConfirmDialog";

import TurnosTable from "@/components/turnos/TurnosTable";
import TurnoDetailModal from "@/components/turnos/TurnoDetailModal";
import TurnoFormModal from "@/components/turnos/TurnoFormModal";

function TurnosPage() {
    const { hasRole } = useAuth();
    const puedeGestionarTurnos = hasRole(
        "admin",
        "recepcionista"
    );
    const puedeEliminarTurnos = hasRole(
        "admin"
    );

    const [turnos, setTurnos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [turnoSeleccionado, setTurnoSeleccionado] = useState(null);
    const [openDetail, setOpenDetail] = useState(false);
    const [openForm, setOpenForm] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [loadingDelete, setLoadingDelete] = useState(false);
    const { showToast } = useToast();

    async function loadData() {
        try{
            setLoading(true)
            const response = await turnoService.getAll()
            setTurnos(response.payload)
        }catch(error){
            console.log(error)
        } finally{
            setLoading(false)
        }
    }

    useEffect(() => {
    loadData();
    }, []);

    function handleView(turno) {
    setTurnoSeleccionado(turno);
    setOpenDetail(true);
    }

function handleCreate() {
    setTurnoSeleccionado(null);
    setOpenForm(true);
    }

function handleEdit(turno) {
    setTurnoSeleccionado(turno);
    setOpenForm(true);
    }

function handleOpenDelete(turno) {
    setTurnoSeleccionado(turno);
    setOpenDelete(true);
    }

async function handleDelete() {
    try {
        setLoadingDelete(true);
        await turnoService.remove(
            turnoSeleccionado._id
        );
        showToast(
            "Turno eliminado correctamente",
            "success"
        );
        loadData();
        setOpenDelete(false);
    } catch (error) {
        console.error(error);
        showToast(
            "Error al eliminar el turno",
            "error"
        );
    } finally {
        setLoadingDelete(false);
    }
    }    

    if (loading) {
    return (
        <Layout>
            Cargando turnos...
        </Layout>
    );
}

    const turnosFiltrados = turnos.filter(turno => {
    const texto = search.toLowerCase();
    return (
        `${turno.clienteId?.nombre ?? ""} ${turno.clienteId?.apellido ?? ""}`
    .toLowerCase()
    .includes(texto)
    ||
    `${turno.profesionalId?.userId?.nombre ?? ""} ${turno.profesionalId?.userId?.apellido ?? ""}`
    .toLowerCase()
    .includes(texto)
    ||
    (turno.tratamientoId?.nombre ?? "")
    .toLowerCase()
    .includes(texto)
    ||
    (turno.estado ?? "")
    .toLowerCase()
    .includes(texto)
    );
    });

    return (

        <Layout>

            <div className="space-y-6"> 
            
            <PageHeader 
                title="Turnos" 
                subtitle="Administración de turnos"
                showAction={puedeGestionarTurnos}
                actionLabel="+ Nuevo turno" 
                onAction={handleCreate} 
            />

            <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Buscar cliente, profesional..."
            />

            <TurnosTable 
                turnos={turnosFiltrados} 
                onView={handleView}
                onEdit={
                    puedeGestionarTurnos
                        ? handleEdit
                        : undefined
                }
                onDelete={
                    puedeEliminarTurnos
                        ? handleOpenDelete
                        : undefined
                }
            />

            <TurnoDetailModal
                open={openDetail}
                onOpenChange={setOpenDetail}
                turno={turnoSeleccionado}
            />

            <TurnoFormModal
                open={openForm}
                onOpenChange={setOpenForm}
                turno={turnoSeleccionado}
                onSuccess={loadData}
            />

            <ConfirmDialog
                open={openDelete}
                onClose={() => setOpenDelete(false)}
                onConfirm={handleDelete}
                loading={loadingDelete}
                title="Eliminar turno"
                description="¿Deseas eliminar este turno?"
                confirmText="Eliminar"
                danger
            />

        </div>

        </Layout>
        
    );
}

export default TurnosPage;