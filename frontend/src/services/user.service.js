import api from "./api";

class UserService {

    async getProfesionalesDisponibles() {
        const response = await api.get(
            "/usuarios/profesionales-disponibles"
        );

        return response.data;
    }

}

export default new UserService();