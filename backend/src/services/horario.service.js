import HorarioRepository from "../repositories/horario.repository.js";
import ProfesionalRepository from "../repositories/profesional.repository.js";
import { ServerError } from "../utils/error.util.js";
import { DIAS } from "../constants/diasSemana.js";

class HorarioService {

    async create(horarioData) {

    // Verificar que exista el profesional
    const profesional = await ProfesionalRepository.findById(
        horarioData.profesionalId
    );

    if (!profesional) {
        throw new ServerError("Profesional no encontrado", 404);
    }

    // Verificar horario válido
    if (horarioData.horaInicio >= horarioData.horaFin) {
        throw new ServerError(
            "La hora de inicio debe ser menor a la hora de fin",
            400
        );
    }

    // Verificar que se envíe al menos un día
    if (
        !horarioData.diasSemana ||
        !Array.isArray(horarioData.diasSemana) ||
        horarioData.diasSemana.length === 0
    ) {
        throw new ServerError(
            "Debe enviar al menos un día de la semana",
            400
        );
    }

    // Obtener horarios existentes
    const horariosExistentes =
        await HorarioRepository.findByProfesional(
            horarioData.profesionalId
        );

    const horariosCreados = [];

    for (const dia of horarioData.diasSemana) {

        // Validar superposición para ese día
        for (const horario of horariosExistentes) {

            if (horario.diaSemana !== dia) {
                continue;
            }

            const seSuperpone =
                horarioData.horaInicio < horario.horaFin &&
                horarioData.horaFin > horario.horaInicio;

            if (seSuperpone) {
                throw new ServerError(
                `Ya existe un horario superpuesto para el día ${DIAS[dia]}`, 
                400
                );
            }
        }

        // Crear documento
        const nuevoHorario = await HorarioRepository.create({
            profesionalId: horarioData.profesionalId,
            diaSemana: dia,
            horaInicio: horarioData.horaInicio,
            horaFin: horarioData.horaFin
        });

        horariosCreados.push(nuevoHorario);
    }

    return horariosCreados;
}

    async findAll() {
        return await HorarioRepository.findAll();
    }

    async findById(id) {
        const horario = await HorarioRepository.findById(id);

        if (!horario) {
            throw new ServerError("Horario no encontrado", 404);
        }
        return horario;
    }

    async findByProfesional(profesionalId) {
        return await HorarioRepository.findByProfesional(profesionalId);
    }

    async update(id, horarioData) {
    const horario = await HorarioRepository.findById(id);
    if (!horario) {
        throw new ServerError(
            "Horario no encontrado",
            404
        );
    }
    if (
        !horarioData.diasSemana ||
        !Array.isArray(horarioData.diasSemana) ||
        horarioData.diasSemana.length !== 1
    ) {
        throw new ServerError(
            "Debe enviarse un único día",
            400
        );
    }
    horarioData.diaSemana =
        horarioData.diasSemana[0];
    delete horarioData.diasSemana;
    return await HorarioRepository.update(
        id,
        horarioData
    );
    }

    async toggle(id) {
    const horario =
        await HorarioRepository.findById(id);
    if (!horario) {
        throw new ServerError(
            "Horario no encontrado",
            404
        );
    }
    horario.activo = !horario.activo;
    await horario.save();
    return horario;
    }

    async softDelete(id) {
        const horario = await HorarioRepository.findById(id);
        if (!horario) {
            throw new ServerError("Horario no encontrado", 404);
        }
        return await HorarioRepository.softDelete(id);
    }
}

export default new HorarioService();