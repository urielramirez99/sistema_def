
import api from "./api";

class TratamientoService {

    async getAll() {
        const response = await api.get("/tratamientos");
        return response.data;
    }

    async getById(id) {
        const response = await api.get(`/tratamientos/${id}`);
        return response.data;
    }

    async create(data) {
        const response = await api.post("/tratamientos", data);
        return response.data;
    }

    async update(id, data) {
        const response = await api.put(`/tratamientos/${id}`, data);
        return response.data;
    }

    async remove(id) {
        const response = await api.delete(`/tratamientos/${id}`);
        return response.data;
    }

}

export default new TratamientoService();