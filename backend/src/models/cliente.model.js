import mongoose from "mongoose";

const clienteSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: true,
            trim: true
        },
        apellido: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            unique: true,
            trim: true,
            lowercase: true
        },
        telefono: {
            type: String,
            required: true
        },
        dni: {
            type: String,
            unique: true,
            required: true
        },
        fechaNacimiento: {
            type: Date
        },
        genero: {
            type: String,
            enum: ["masculino", "femenino", "otro"]
        },
        observaciones: {
            type: String,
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

const Cliente = mongoose.model("Cliente", clienteSchema);

export default Cliente;