import mongoose from "mongoose";

const horarioSchema = new mongoose.Schema(
    {
        profesionalId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Profesional",
            required: true
        },

        diaSemana: {
            type: Number,
            required: true,
            min: 0,
            max: 6
        },

        horaInicio: {
            type: String,
            required: true
        },

        horaFin: {
            type: String,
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

const Horario = mongoose.model("Horario", horarioSchema);

export default Horario;