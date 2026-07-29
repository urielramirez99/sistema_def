import clienteRepository from "../repositories/cliente.repository.js";
import { ServerError } from "../utils/error.util.js";
import mongoose from "mongoose";

class ClienteService {
    //recibe cliente data
    async create(clienteData) {
        //existe el dni
        const existingDni = await clienteRepository.findByDni(clienteData.dni);
        if (existingDni) {
            throw new ServerError("Ya existe un cliente con ese DNI", 400);
        }
        if (clienteData.email) {
            //existe el mail
            const existingEmail = await clienteRepository.findByEmail(clienteData.email);
            if (existingEmail) {
                throw new ServerError("Ya existe un cliente con ese email", 400);
            }
        }
        //guardar cliente
        const newCliente = await clienteRepository.create(clienteData);
        //devolver cliente
        return newCliente;
    }

    async findAll() {
    return await clienteRepository.findAll();
    }
    
    //buscamos cliente por id
    async findById(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ServerError("ID de cliente inválido", 400);
        }

        const cliente = await clienteRepository.findById(id);
            if (!cliente) {
                throw new ServerError("Cliente no encontrado", 404);
            }
            return cliente;
    }

    async update(id, clienteData) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new ServerError("ID de cliente inválido", 400);
        }
        const cliente = await clienteRepository.findById(id);
            if (!cliente) {
                throw new ServerError("Cliente no encontrado", 404);
        }

        // Verificar DNI si cambió
        if (clienteData.dni && clienteData.dni !== cliente.dni) {
            const existingDni = await clienteRepository.findByDni(clienteData.dni);
        if (existingDni) {
            throw new ServerError("Ya existe un cliente con ese DNI", 400);
        }
        }
        // Verificar email si cambió
        if (
        clienteData.email &&
        clienteData.email !== cliente.email) {
            const existingEmail = await clienteRepository.findByEmail(clienteData.email);
                if (existingEmail) {
                    throw new ServerError("Ya existe un cliente con ese email", 400);
            }
        }
            return await clienteRepository.update(id, clienteData);
        }

        async softDelete(id) {
            if (!mongoose.Types.ObjectId.isValid(id)) {
                throw new ServerError("ID de cliente inválido", 400);
            }
            const cliente = await clienteRepository.findById(id);
            if (!cliente) {
                throw new ServerError("Cliente no encontrado", 404);
            }
            return await clienteRepository.softDelete(id);
        }


}

export default new ClienteService();