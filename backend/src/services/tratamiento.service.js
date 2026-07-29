import mongoose from "mongoose";
import TratamientoRepository from "../repositories/tratamiento.repository.js";
import { ServerError } from "../utils/error.util.js";

class TratamientoService {
    async create(tratamientoData) {
    //existeun tratamiento con ese nombre?
    const existingTratamiento = await TratamientoRepository.findByNombre(
        tratamientoData.nombre
    );
    //si existe, lanzamos error
    if (existingTratamiento) {
        throw new ServerError("Ya existe un tratamiento con ese nombre", 400);
    }
    //si no existe, creamos el tratamiento
    return await TratamientoRepository.create(tratamientoData);
    }

    async findAll() {
    return await TratamientoRepository.findAll();
    }

    async findById(id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ServerError("ID de tratamiento inválido", 400);
    }
    const tratamiento = await TratamientoRepository.findById(id);
    if (!tratamiento) {
        throw new ServerError("Tratamiento no encontrado", 404);
    }
    return tratamiento;
    }

    async update(id, tratamientoData) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new ServerError("ID de tratamiento inválido", 400);
        }
        const tratamiento = await TratamientoRepository.findById(id);
        if (!tratamiento) {
            throw new ServerError("Tratamiento no encontrado", 404);
        }
        if (
        tratamientoData.nombre &&
        tratamientoData.nombre !== tratamiento.nombre) {
        const existingTratamiento =
            await TratamientoRepository.findByNombre(
                tratamientoData.nombre);
            if (existingTratamiento) {
                throw new ServerError(
                "Ya existe un tratamiento con ese nombre",
                400);
            }
        }
    return await TratamientoRepository.update(id, tratamientoData);
    }

    async softDelete(id) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ServerError("ID de tratamiento inválido", 400);
    }
    const tratamiento = await TratamientoRepository.findById(id);
    if (!tratamiento) {
        throw new ServerError("Tratamiento no encontrado", 404);
    }
    return await TratamientoRepository.softDelete(id);
    }


}

export default new TratamientoService();
