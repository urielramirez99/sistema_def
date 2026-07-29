import Horario from "../models/horario.model.js";

class HorarioRepository {

    async create(horarioData) {
        return await Horario.create(horarioData);
    }

    async findAll() {
        return await Horario.find({ activo: true })
            .populate({
                path: "profesionalId",
                populate: {
                    path: "userId",
                    select: "-password"
                }
            });
    }

    async findById(id) {
        return await Horario.findById(id)
            .populate({
                path: "profesionalId",
                populate: {
                    path: "userId",
                    select: "-password"
                }
            });
    }

    async findByProfesional(profesionalId) {
    return await Horario.find({
        profesionalId,
        activo: true
    })
    .populate({
        path: "profesionalId",
        populate: {
            path: "userId",
            select: "-password"
        }
    })
    .sort({
        diaSemana: 1,
        horaInicio: 1
    });
    }

    async update(id, horarioData) {
        return await Horario.findByIdAndUpdate(
            id,
            horarioData,
            { new: true }
        ).populate({
            path: "profesionalId",
            populate: {
                path: "userId",
                select: "-password"
            }
        });
    }

    async softDelete(id) {
        return await Horario.findByIdAndUpdate(
            id,
            { activo: false },
            { new: true }
        );
    }

}

export default new HorarioRepository();