import api from "./api";

class AgendaService {

    async getAgendaDiaria(fecha) {
        const response = await api.get(
            `/agenda/${fecha}`
        );
        return response.data;
    }

    async getAgendaProfesional(
        profesionalId,
        fecha
    ) {
        const response = await api.get(
            `/agenda/profesional/${profesionalId}/${fecha}`
        );
        return response.data;
    }

    async getAgendaSemanal(fechaInicio) {
        const response = await api.get(
            `/agenda/semana/${fechaInicio}`
        );
        return response.data;
    }

    async getAgendaMensual(anio, mes) {
        const response = await api.get(
            `/agenda/mes/${anio}/${mes}`
        );
        return response.data;
    }

}

export default new AgendaService();