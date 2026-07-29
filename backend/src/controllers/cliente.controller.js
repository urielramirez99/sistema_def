import clienteService from "../services/cliente.service.js";

class ClienteController {
    async create(req, res, next) {
        try {
            const clienteData = req.body;
            const newCliente = await clienteService.create(clienteData);
            return res.status(201).json({
                ok: true,
                message: "Cliente creado correctamente",
                payload: newCliente
            });
        } catch (error) {
            next(error);
        }
    }

    async findAll(req, res, next) {
    try {
        const clientes = await clienteService.findAll();
        return res.status(200).json({
            ok: true,
            payload: clientes
        });
    } catch (error) {
        next(error);
    }
    }

    async findById(req, res, next) {
    try {
        const { id } = req.params;
        const cliente = await clienteService.findById(id);
        return res.status(200).json({
            ok: true,
            payload: cliente
        });
    } catch (error) {
        next(error);
    }
    }

    async update(req, res, next) {
    try {
        const { id } = req.params;
        const clienteActualizado = await clienteService.update(
            id,
            req.body
        );
        return res.status(200).json({
            ok: true,
            message: "Cliente actualizado correctamente",
            payload: clienteActualizado
        });
    } catch (error) {
        next(error);
    }
    }

    async softDelete(req, res, next) {
    try {
        const { id } = req.params;
        await clienteService.softDelete(id);
        return res.status(200).json({
            ok: true,
            message: "Cliente desactivado correctamente"
        });
    } catch (error) {
        next(error);
    }
    }

}


export default new ClienteController();