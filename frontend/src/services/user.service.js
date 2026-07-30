import api from "./api";

class UserService {

    async getAll() {
        const response = await api.get("/usuarios");
        return response.data;
    }

    async getById(id) {
        const response = await api.get(`/usuarios/${id}`);
        return response.data;
    }

    async create(data) {
        const response = await api.post("/usuarios", data);
        return response.data;
    }

    async update(id, data) {
        const response = await api.put(
            `/usuarios/${id}`,
            data
        );
        return response.data;
    }

    async remove(id) {
        const response = await api.delete(
            `/usuarios/${id}`
        );
        return response.data;
    }
}

export default new UserService();