import mongoose from "mongoose";

const profesionalSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },
        especialidades: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Tratamiento"
            }
        ],
        colorCalendario: {
            type: String,
            default: "#3B82F6"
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

const Profesional = mongoose.model("Profesional", profesionalSchema);

export default Profesional;