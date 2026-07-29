import api from "./api";

class TurnoService {

    async getAll() {
        const response = await api.get("/turnos");
        return response.data;
    }

    async getHorariosDisponibles({profesionalId, tratamientoId,fecha}) {
        const response = await api.get(
        "/turnos/horarios-disponibles",
        {
            params: {
                profesionalId,
                tratamientoId,
                fecha
            }
        }
    );
    return response.data;
    }

    async getById(id) {
        const response = await api.get(`/turnos/${id}`);
        return response.data;
    }

    async getByFecha(fecha) {
        const response = await api.get(`/turnos/fecha/${fecha}`);
        return response.data;
    }

    async create(data) {
        const response = await api.post("/turnos", data);
        return response.data;
    }

    async update(id, data) {
        const response = await api.put(`/turnos/${id}`, data);
        return response.data;
    }

    async updateEstado(id, estado) {
        const response = await api.patch(`/turnos/${id}/estado`, { estado });
        return response.data;
    }

    async remove(id) {
        const response = await api.delete(`/turnos/${id}`);
        return response.data;
    }

}

export default new TurnoService();