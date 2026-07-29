import UserRepository from "../repositories/user.repositories.js";
import ProfesionalRepository from "../repositories/profesional.repository.js";

class UserService {

    async getProfesionalesDisponibles() {

        const usuarios =
            await UserRepository.findProfesionalesDisponibles();

        const profesionales =
            await ProfesionalRepository.findAll();

        const idsProfesionales = profesionales.map(
            profesional => profesional.userId.toString()
        );

        return usuarios
            .filter(
                usuario =>
                    !idsProfesionales.includes(
                        usuario._id.toString()
                    )
            )
            .map(usuario => ({
                _id: usuario._id,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
            }));
    }

}

export default new UserService();