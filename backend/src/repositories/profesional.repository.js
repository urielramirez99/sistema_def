import Profesional from "../models/profesional.model.js";

class ProfesionalRepository {

    async create(profesionalData) {
        return await Profesional.create(profesionalData);
    }

    async findAll() {
        return await Profesional.find({ activo: true })
            .populate("userId", "-password")
            .populate("especialidades");
    }

    async findById(id) {
        return await Profesional.findById(id)
            .populate("userId", "-password")
            .populate("especialidades");
    }

    async findByUserId(userId) {
    return await Profesional.findOne({ userId })
        .populate("userId", "-password")
        .populate("especialidades");
    }

    async update(id, profesionalData) {
        return await Profesional.findByIdAndUpdate(
            id,
            profesionalData,
            { new: true }
        )
        .populate("userId", "-password")
        .populate("especialidades");
    }

    async softDelete(id) {
        return await Profesional.findByIdAndUpdate(
            id,
            { activo: false },
            { new: true }
        );
    }

}

export default new ProfesionalRepository();