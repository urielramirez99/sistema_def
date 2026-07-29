import mongoose from "mongoose";
import { ESTADOS_TURNO } from "../constants/estadosTurno.js";

const turnoSchema = new mongoose.Schema(
    {
        clienteId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Cliente",
            required: true
        },

        profesionalId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Profesional",
            required: true
        },

        tratamientoId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Tratamiento",
            required: true
        },

        fecha: {
            type: Date,
            required: true
        },

        horaInicio: {
            type: String,
            required: true
        },

        horaFin: {
            type: String,
            required: true
        },

        estado: {
            type: String,
            enum:  ESTADOS_TURNO,
            default: "pendiente"
        },

        observaciones: {
            type: String,
            trim: true,
            default: ""
        },

        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        activo: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Turno = mongoose.model("Turno", turnoSchema);

export default Turno;