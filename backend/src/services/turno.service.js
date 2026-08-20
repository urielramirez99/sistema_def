import TurnoRepository from "../repositories/turno.repository.js";
import ClienteRepository from "../repositories/cliente.repository.js";
import ProfesionalRepository from "../repositories/profesional.repository.js";
import TratamientoRepository from "../repositories/tratamiento.repository.js";
import HorarioRepository from "../repositories/horario.repository.js";
import { ServerError } from "../utils/error.util.js";
import { obtenerDiaSemana } from "../utils/date.util.js";
import { estaDentroDelHorarioLaboral, obtenerHorarioDelDia } from "../utils/horario.util.js";
import { sumarMinutos } from "../utils/time.util.js";
import { horarioDisponible, generarHorariosDisponibles } from "../utils/turno.util.js";

class TurnoService {
    async create(turnoData, createdBy) {
        console.log("===== ENTRE AL CREATE NUEVO =====");
    // Verificar cliente
    const cliente = await ClienteRepository.findById(
        turnoData.clienteId
    );
    if (!cliente) {
        throw new ServerError("Cliente no encontrado", 404);
    }

    // Verificar profesional
    const profesional = await ProfesionalRepository.findById(
        turnoData.profesionalId
    );
    if (!profesional) {
        throw new ServerError("Profesional no encontrado", 404);
    }

    // Verificar tratamiento
    const tratamiento = await TratamientoRepository.findById(
        turnoData.tratamientoId
    );
    if (!tratamiento) {
        throw new ServerError("Tratamiento no encontrado", 404);
    }


    // Obtener día de la semana
    const diaSemana = obtenerDiaSemana(turnoData.fecha);

    // Buscar horarios del profesional
    const horarios = await HorarioRepository.findByProfesional(
        turnoData.profesionalId
    );

    // Buscar horario laboral del día
    const horarioLaboral = obtenerHorarioDelDia(
        horarios,
        diaSemana
    );
    if (!horarioLaboral) {
        throw new ServerError(
            "El profesional no trabaja ese día",
            400
        );
    }

    // Calcular hora de fin automáticamente
    const horaFin = sumarMinutos(
        turnoData.horaInicio,
        tratamiento.duracionMinutos
    );

    // Validar horario laboral
    if (
        !estaDentroDelHorarioLaboral(
            turnoData.horaInicio,
            horaFin,
            horarioLaboral
        )
    ) {
        throw new ServerError(
            "El turno está fuera del horario laboral",
            400
        );
    }

    // Buscar turnos del profesional para esa fecha
    const turnosExistentes =
        await TurnoRepository.findByProfesionalYFecha(
            turnoData.profesionalId,
            turnoData.fecha
        );

    //tratamiento pertenezca al profesional
    const ids = profesional.especialidades.map(
    esp => (esp._id ?? esp).toString()
    );
    const puedeRealizar = ids.includes(
    tratamiento._id.toString()
    );
    if (!puedeRealizar) {
    throw new ServerError(
        "El profesional no realiza ese tratamiento",
        400
    );
    }

    // Validar disponibilidad
    if (
        !horarioDisponible(
            turnoData.horaInicio,
            horaFin,
            turnosExistentes
        )
    ) {
        throw new ServerError(
            "El profesional ya tiene un turno en ese horario",
            400
        );
    }
    // Guardar turno
    const nuevoTurno = await TurnoRepository.create({
    ...turnoData,
    horaFin,
    createdBy
    });
    return await TurnoRepository.findById(nuevoTurno._id);
    }

    async findAll(user) {
    // Admin y recepcionista pueden ver todos los turnos
    if (
        user.rol === "admin" ||
        user.rol === "recepcionista"
    ){
        return await TurnoRepository.findAll();
    }
    if (user.rol === "profesional") {
        const profesional =
            await ProfesionalRepository.findByUserId(
                user._id
            );
        if (!profesional) {
            throw new ServerError(
                "No existe una ficha profesional asociada a este usuario",
                404
            );
        }
        return await TurnoRepository.findByProfesional(
            profesional._id
        );
    }
    throw new ServerError(
        "No tienes permisos para ver los turnos",
        403
    );
    }

    async findById(id) {
        const turno = await TurnoRepository.findById(id);

        if (!turno) {
            throw new ServerError("Turno no encontrado", 404);
        }
        return turno;
    }

    async findByFecha(fecha) {
    const turnos = await TurnoRepository.findByFecha(
        fecha
    );
    return turnos;
    }
    
    async findByProfesional(profesionalId) {
    const profesional =
        await ProfesionalRepository.findById(profesionalId);
    if (!profesional) {
        throw new ServerError(
            "Profesional no encontrado",
            404
        );
    }
    return await TurnoRepository.findByProfesional(
        profesionalId
    );
    }

    async findByCliente(clienteId) {
    const cliente =
        await ClienteRepository.findById(clienteId);
    if (!cliente) {
        throw new ServerError(
            "Cliente no encontrado",
            404
        );
    }
    return await TurnoRepository.findByCliente(
        clienteId
    );
    }

    async updateEstado(id, estado) {
    const turno =
        await TurnoRepository.findById(id);
    if (!turno) {
        throw new ServerError(
            "Turno no encontrado",
            404
        );
    }
    return await TurnoRepository.update(id, {
        estado
    });
    }

    async update(id, turnoData) {
    const turno = await TurnoRepository.findById(id);
    if (!turno) {
        throw new ServerError(
            "Turno no encontrado",
            404
        );
    }
    return await TurnoRepository.update(id, {
        estado: turnoData.estado,
        observaciones: turnoData.observaciones
    });
    }

    
    async softDelete(id) {
    const turno = await TurnoRepository.findById(id);
    if (!turno) {
        throw new ServerError(
            "Turno no encontrado",
            404
        );
    }
    return await TurnoRepository.softDelete(id);
    }

    async getHorariosDisponibles({
    profesionalId,
    tratamientoId,
    fecha }) {
    // Verificar profesional
    const profesional =
        await ProfesionalRepository.findById(
            profesionalId
        );
    if (!profesional) {
        throw new ServerError(
            "Profesional no encontrado",
            404
        );
    }

    // Verificar tratamiento
    const tratamiento =
        await TratamientoRepository.findById(
            tratamientoId
        );
    if (!tratamiento) {
        throw new ServerError(
            "Tratamiento no encontrado",
            404
        );
    }

    // Obtener día de la semana
    const diaSemana = obtenerDiaSemana(fecha);

    // Buscar horarios laborales
    const horarios =
        await HorarioRepository.findByProfesional(
            profesionalId
        );
    const horarioLaboral =
        obtenerHorarioDelDia(
            horarios,
            diaSemana
        );
    if (!horarioLaboral) {
        return [];
    }

    // Buscar turnos ya ocupados
    const turnosExistentes =
        await TurnoRepository.findByProfesionalYFecha(
            profesionalId,
            fecha
        );

    // Generar horarios disponibles
    return generarHorariosDisponibles(
        horarioLaboral,
        tratamiento.duracionMinutos,
        turnosExistentes
    );
    }


}

export default new TurnoService();