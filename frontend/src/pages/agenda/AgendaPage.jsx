import { useEffect, useState } from "react";

import Layout from "@/components/layout/Layout";

import AgendaService from "@/services/agenda.service";
import TurnoService from "@/services/turno.service";

import { useToast } from "@/context/ToastContext";

import AgendaToolbar from "@/components/agenda/AgendaToolbar";
import AgendaGrid from "@/components/agenda/AgendaGrid";

function AgendaPage() {
    const hoy = new Date()
        .toISOString()
        .split("T")[0];
    const [fecha, setFecha] = useState(hoy);
    const [agenda, setAgenda] = useState([]);
    const [loading, setLoading] = useState(true);
    const { showToast } = useToast();

    async function loadAgenda() {
        try {
            setLoading(true);
            const response =
                await AgendaService.getAgendaDiaria(fecha);
            setAgenda(response.payload.agenda);
        } catch (error) {
            console.error(error);
            showToast(
                "Error al cargar la agenda",
                "error"
            );
        } finally {
            setLoading(false);
        }
    }
    async function actualizarEstado(id, estado) {
        try {
            await TurnoService.updateEstado(
                id,
                estado
            );
            showToast(
                "Estado actualizado correctamente",
                "success"
            );
            loadAgenda();
        } catch (error) {
            console.error(error);
            showToast(
                "No se pudo actualizar el estado",
                "error"
            );
        }
    }
    useEffect(() => {
        loadAgenda();
    }, [fecha]);

    return (

    <Layout>    
        <div className="space-y-6">

            <AgendaToolbar
                fecha={fecha}
                onFechaChange={setFecha}
            />

            <AgendaGrid
                agenda={agenda}
                loading={loading}
                onActualizarEstado={actualizarEstado}
            />
        </div>
    </Layout>    
    );
}

export default AgendaPage;