import bcrypt from "bcrypt";

import UserRepository from "../repositories/user.repositories.js";
import ProfesionalRepository from "../repositories/profesional.repository.js";

import { ServerError } from "../utils/error.util.js";

class UserService {

    async create(userData) {
        const existe = await UserRepository.findByEmail(
            userData.email
        );
        if (existe) {
            throw new ServerError(
                "El email ya está registrado",
                400
            );
        }
        const password = await bcrypt.hash(
            userData.password,
            10
        );
        const usuario = await UserRepository.create({
            ...userData,
            password
        });
        if (usuario.rol === "profesional") {
            await ProfesionalRepository.create({
                userId: usuario._id,
            });
        }
        const usuarioCreado = await UserRepository.findById(
            usuario._id
        );

        return usuarioCreado;  
    }

    async findAll() {
        return await UserRepository.findAll();
    }

    async findById(id) {
        const usuario = await UserRepository.findById(id);
        if (!usuario) {
            throw new ServerError(
                "Usuario no encontrado",
                404
            );
        }
        return usuario;
    }

    async update(id, userData) {
        const usuario = await UserRepository.findById(id);
        if (!usuario) {
            throw new ServerError(
                "Usuario no encontrado",
                404
            );
        }
        if (
            userData.email &&
            userData.email !== usuario.email
        ) {
            const existe =
                await UserRepository.findByEmail(
                    userData.email
                );
            if (existe) {
                throw new ServerError(
                    "El email ya está registrado",
                    400
                );
            }
        }
        if (userData.password) {
            userData.password = await bcrypt.hash(
                userData.password,
                10
            );
        }
        return await UserRepository.update(
            id,
            userData
        );

    }

    async softDelete(id) {
        const usuario =
            await UserRepository.findById(id);
        if (!usuario) {
            throw new ServerError(
                "Usuario no encontrado",
                404
            );
        }
        return await UserRepository.softDelete(id);
    }

    async getProfesionalesDisponibles() {
        const usuarios =
            await UserRepository.findProfesionalesDisponibles();
        const profesionales =
            await ProfesionalRepository.findAll();
        const idsProfesionales =
            profesionales.map(
                p => p.userId.toString()
            );
        return usuarios
            .filter(
                usuario =>
                    !idsProfesionales.includes(
                        usuario._id.toString()
                    )
            )
            .map(usuario => ({
                _id: usuario._id,
                nombre: usuario.nombre,
                apellido: usuario.apellido,
            }));
    }
}

export default new UserService();