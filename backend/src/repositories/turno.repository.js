import Turno from "../models/turno.model.js";

class TurnoRepository {

    async create(turnoData) {
        return await Turno.create(turnoData);
    }

    async findAll() {
        return await Turno.find({ activo: true })
            .populate("clienteId")
            .populate({
                path: "profesionalId",
                populate: {
                    path: "userId",
                    select: "-password"
                }
            })
            .populate("tratamientoId")
            .populate("createdBy", "-password");
    }

    async findById(id) {
        return await Turno.findById(id)
            .populate("clienteId")
            .populate({
                path: "profesionalId",
                populate: {
                    path: "userId",
                    select: "-password"
                }
            })
            .populate("tratamientoId")
            .populate("createdBy", "-password");
    }

    async findByProfesionalYFecha(profesionalId, fecha) {
    return await Turno.find({
        profesionalId,
        fecha,
        activo: true
    })
    .populate("clienteId")
    .populate("tratamientoId")
    .populate({
        path: "profesionalId",
        populate: {
            path: "userId",
            select: "-password"
        }
    })
    .populate("createdBy", "-password")
    .sort({
        horaInicio: 1
    });
    }

    async findByCliente(clienteId) {
    return await Turno.find({
        clienteId,
        activo: true
    })
    .populate("clienteId")
    .populate({
        path: "profesionalId",
        populate: {
            path: "userId",
            select: "-password"
        }
    })
    .populate("tratamientoId")
    .sort({
        fecha: 1,
        horaInicio: 1
    });
    }

    async update(id, turnoData) {
        return await Turno.findByIdAndUpdate(
            id,
            turnoData,
            {
                new: true
            }
        )
            .populate("clienteId")
            .populate({
                path: "profesionalId",
                populate: {
                    path: "userId",
                    select: "-password"
                }
            })
            .populate("tratamientoId")
            .populate("createdBy", "-password");
    }

    async softDelete(id) {
        return await Turno.findByIdAndUpdate(
            id,
            {
                activo: false
            },
            {
                new: true
            }
        );
    }

    async findByFecha(fecha) {
    return await Turno.find({
        fecha,
        activo: true
    })
        .populate("tratamientoId")
        .populate("clienteId")
        .populate({
            path: "profesionalId",
            populate: {
                path: "userId",
                select: "-password"
            }
        })
        .sort({
            horaInicio: 1
        });
    }
    async findByProfesional(profesionalId) {
    return await Turno.find({
        profesionalId,
        activo: true
    })
    .populate("clienteId")
    .populate({
        path: "profesionalId",
        populate: {
            path: "userId",
            select: "-password"
        }
    })
    .populate("tratamientoId")
    .sort({
        fecha: 1,
        horaInicio: 1
    });
    }

}

export default new TurnoRepository();