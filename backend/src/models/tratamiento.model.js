import mongoose from "mongoose";

const tratamientoSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        precio: {
            type: Number,
            required: true,
            min: 0
        },
        duracionMinutos: {
            type: Number,
            required: true,
            min: 1
        },
        sesionesRecomendadas: {
            type: Number,
            required: true,
            min: 1
        },
        descripcion: {
            type: String,
            trim: true,
            default: ""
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

const Tratamiento = mongoose.model("Tratamiento", tratamientoSchema);

export default Tratamiento;