import api from "./api";

class HorarioService {

    async getAll() {
        const response = await api.get("/horarios");
        return response.data;
    }

    async getById(id) {
        const response = await api.get(`/horarios/${id}`);
        return response.data;
    }

    async create(data) {
        const response = await api.post("/horarios", data);
        return response.data;
    }

    async update(id, data) {
        const response = await api.put(`/horarios/${id}`, data);
        return response.data;
    }

    async remove(id) {
        const response = await api.delete(`/horarios/${id}`);
        return response.data;
    }

    async getByProfesional(id) {
    const response = await api.get(`/horarios/profesional/${id}`);
    return response.data;
}

}

export default new HorarioService();