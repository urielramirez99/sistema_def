import api from "./api";

class ClienteService {
    async getAll() {
        const response = await api.get("/clientes");
        return response.data;
    }

    async getById(id) {
        const response = await api.get(`/clientes/${id}`);
        return response.data;
    }

    async create(data) {
        const response = await api.post("/clientes", data);
        return response.data;
    }

    async update(id, data) {
        const response = await api.put(`/clientes/${id}`, data);
        return response.data;
    }

    async remove(id) {
        const response = await api.delete(`/clientes/${id}`);
        return response.data;
    }
}

export default new ClienteService();