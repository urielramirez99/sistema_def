import api from "./api";

class AgendaService {

    async disponibilidad(id, date){
        const response = await api.get(`/disponibilidad/${id}/${date}`)
        return response.data
    }

    async getByProfesional(id, date){
        const response = await api.get(`/profesional/${id}/${date}`)
        return response.data
    }

    async getAgendaByWeek(date){
        const response = await api.get(`/semana/${date}`)
        return response.data
    }

    async getAgendaByMonth(año, mes){
        const response = await api.get(`/mes/${año}/${mes}`)
        return response.data
    }

    async getAgendaByDay(fecha){
        const response = await api.get(`/${fecha}`)
        return response.data
    }
}

export default new AgendaService