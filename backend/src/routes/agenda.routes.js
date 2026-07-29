import { Router } from "express";
import agendaController from "../controllers/agenda.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import roleMiddleware from "../middlewares/role.middleware.js";

const authrouter = Router();

// Disponibilidad
authrouter.get(
    "/disponibilidad/:profesionalId/:fecha",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista", "profesional"]),
    agendaController.getDisponibilidad
);

// Agenda de un profesional
authrouter.get(
    "/profesional/:profesionalId/:fecha",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista", "profesional"]),
    agendaController.getAgendaProfesional
);

// Agenda semanal
authrouter.get(
    "/semana/:fechaInicio",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista", "profesional"]),
    agendaController.getAgendaSemanal
);

// Agenda mensual
authrouter.get(
    "/mes/:anio/:mes",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista", "profesional"]),
    agendaController.getAgendaMensual
);

// Agenda diaria
authrouter.get(
    "/:fecha",
    authMiddleware,
    roleMiddleware(["admin", "recepcionista", "profesional"]),
    agendaController.getAgendaDiaria
);









export default authrouter;