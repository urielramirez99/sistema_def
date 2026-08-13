import ClienteModel from "../models/cliente.model.js";
import ProfesionalModel from "../models/profesional.model.js";
import TratamientoModel from "../models/tratamiento.model.js";
import TurnoModel from "../models/turno.model.js";

class DashboardRepository {

    async countClientes() {
        return await ClienteModel.countDocuments({
            activo: true
        });
    }

    async countProfesionales() {
        return await ProfesionalModel.countDocuments({
            activo: true
        });
    }

    async countTratamientos() {
        return await TratamientoModel.countDocuments({
            activo: true
        });
    }

    async countTurnosHoy(fecha) {
        return await TurnoModel.countDocuments({
            fecha,
            activo: true
        });
    }

    async getProximosTurnos(limite = 5) {

    const inicioHoy = new Date();
    inicioHoy.setHours(0, 0, 0, 0);

    const finHoy = new Date();
    finHoy.setHours(23, 59, 59, 999);

    return await TurnoModel.find({
        activo: true,
        fecha: {
            $gte: inicioHoy
        }
    })
        .populate("clienteId", "nombre apellido")
        .populate({
            path: "profesionalId",
            populate: {
                path: "userId",
                select: "nombre apellido"
            }
        })
        .populate("tratamientoId", "nombre")
        .sort({
            fecha: 1,
            horaInicio: 1
        })
        .limit(limite);
    }

    async countTurnosPendientes() {
    return await TurnoModel.countDocuments({
        estado: "pendiente",
        activo: true
    });
    }

    async countTurnosConfirmados() {
    return await TurnoModel.countDocuments({
        estado: "confirmado",
        activo: true
    });
    }

    async countTurnosCancelados() {
    return await TurnoModel.countDocuments({
        estado: "cancelado",
        activo: true
    });
    }

    async getResumenTurnosHoy(fecha) {
        const [pendientes, confirmados, cancelados] =
        await Promise.all([
            TurnoModel.countDocuments({
                fecha,
                estado: "pendiente",
                activo: true
            }),
            TurnoModel.countDocuments({
                fecha,
                estado: "confirmado",
                activo: true
            }),
            TurnoModel.countDocuments({
                fecha,
                estado: "cancelado",
                activo: true
            })
        ]);
    return {
        pendientes,
        confirmados,
        cancelados,
        total: pendientes + confirmados + cancelados
    };
    }

}

export default new DashboardRepository();