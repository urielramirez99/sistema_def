import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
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
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },
        telefono: {
            type: String,
            required: true,
            trim: true
        },
        password: {
            type: String,
            required: true
        },
        rol: {
            type: String,
            enum: ["admin", "recepcionista", "profesional"],
            default: "recepcionista"
        },
        activo: {
            type: Boolean,
            default: true
        },
        ultimoLogin: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

const User = mongoose.model("User", userSchema);

export default User;