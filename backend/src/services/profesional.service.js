import UserRepositories from "../repositories/user.repositories.js";
import { ServerError } from "../utils/error.util.js";
import ProfesionalRepository from "../repositories/profesional.repository.js";
import mongoose from "mongoose";


class ProfesionalService {
    async create(profesionalData) {

    // 1. Buscar usuario
    const user = await UserRepositories.findById(profesionalData.userId);

    if (!user) {
        throw new ServerError("Usuario no encontrado", 404);
    }

    // 2. Validar rol
    if (user.rol !== "profesional") {
        throw new ServerError(
            "El usuario debe tener el rol profesional",
            400
        );
    }

    // 3. Validar que no exista otra ficha
    const existingProfesional =
        await ProfesionalRepository.findByUserId(profesionalData.userId);

    if (existingProfesional) {
        throw new ServerError(
            "Este usuario ya tiene una ficha profesional",
            400
        );
    }

    // 4. Crear profesional
    return await ProfesionalRepository.create(profesionalData);
    }

    async findAll() {
    return await ProfesionalRepository.findAll();
    }

    async findById(id) {
        return await ProfesionalRepository.findById(id);
    }

    async update(id, data) {
        return await ProfesionalRepository.update(id, data);
    }

    async softDelete(id) {
        return await ProfesionalRepository.softDelete(id);
    }
}

export default new ProfesionalService();
