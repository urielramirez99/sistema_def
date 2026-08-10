import UserRepositories from "../repositories/user.repositories.js";
import { ServerError } from "../utils/error.util.js";
import ProfesionalRepository from "../repositories/profesional.repository.js";
import TratamientoRepository from "../repositories/tratamiento.repository.js";
import mongoose from "mongoose";


class ProfesionalService {
    
    async validarTratamientos(especialidades = []) {
        if (!Array.isArray(especialidades)) {
            throw new ServerError(
                "Las especialidades deben ser un array",
                400
            );
        }
        for (const tratamientoId of especialidades) {
            const tratamiento =
                await TratamientoRepository.findById(
                    tratamientoId
                );
            if (!tratamiento) {
                throw new ServerError(
                    `El tratamiento ${tratamientoId} no existe`,
                    404
                );
            }
            if (!tratamiento.activo) {
                throw new ServerError(
                    `El tratamiento "${tratamiento.nombre}" está inactivo`,
                    400
                );
            }
        }
    }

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

    // 4. Validar tratamientos
        await this.validarTratamientos(
            profesionalData.especialidades
        );

    // 5. Crear profesional
    return await ProfesionalRepository.create(profesionalData);
    }

    async findAll() {
    return await ProfesionalRepository.findAll();
    }

    async findById(id) {
        return await ProfesionalRepository.findById(id);
    }

    async update(id, data) {
        if (data.especialidades !== undefined) {
            await this.validarTratamientos(
                data.especialidades
            );
        }
        return await ProfesionalRepository.update(
            id,
            data
        );
    }

    async softDelete(id) {
        return await ProfesionalRepository.softDelete(id);
    }
}

export default new ProfesionalService();
