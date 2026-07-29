import Cliente from "../models/cliente.model.js";

class ClienteRepository {
    async create(clienteData) {
        const cliente = new Cliente(clienteData);
        return await cliente.save();
    }

    //devuelve todos los clientes que esten activos
    async findAll() {
        return await Cliente.find({ activo: true });
    }

    async findById(id) {
        return await Cliente.findById(id)
    }

    async findByEmail(email) {
        return await Cliente.findOne({ email });
    }

    async findByDni(dni) {
        return await Cliente.findOne({ dni });
    }

    async update(id, clienteData) {
        return await Cliente.findByIdAndUpdate(
            id,
            clienteData,
            {
                new: true
            }
    )
    }
    
    //no borrar el cliente, solo marcarlo como inactivo
    async softDelete(id) {
        return await Cliente.findByIdAndUpdate(
        id,
        {
            activo: false
        },
        {
            new: true
        }
        );
    }

}

export default new ClienteRepository();