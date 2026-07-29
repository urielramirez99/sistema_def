import api from "./api";

class ProfesionalService {

    async getAll() {
        const response = await api.get("/profesionales");
        return response.data;
    }

    async getById(id) {
        const response = await api.get(`/profesionales/${id}`);
        return response.data;
    }

    async create(data) {
        const response = await api.post("/profesionales", data);
        return response.data;
    }

    async update(id, data) {
        const response = await api.put(`/profesionales/${id}`, data);
        return response.data;
    }

    async remove(id) {
        const response = await api.delete(`/profesionales/${id}`);
        return response.data;
    }
}

export default new ProfesionalService();