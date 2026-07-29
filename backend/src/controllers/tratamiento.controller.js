import tratamientoService from "../services/tratamiento.service.js";

class TratamientoController {
    async create(req, res, next) {
        try {
            const tratamientoData = req.body;
            const newTratamiento = await tratamientoService.create(tratamientoData);
            return res.status(201).json({
                ok: true,
                message: "Tratamiento creado correctamente",
                payload: newTratamiento
            });
        } catch (error) {
            next(error);
        }
    }

    async findAll(req, res, next) {
        try {
            const tratamientos = await tratamientoService.findAll();
            return res.status(200).json({
                ok: true,
                payload: tratamientos
            });
        } catch (error) {
            next(error);
        }
        }

    async findById(req, res, next) {
        try {
            const { id } = req.params;
            const tratamiento = await tratamientoService.findById(id);
            return res.status(200).json({
                ok: true,
                payload: tratamiento
            });
        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {
            const { id } = req.params;
            const tratamientoActualizado = await tratamientoService.update(
                id,
                req.body
            );
            return res.status(200).json({
                ok: true,
                message: "Tratamiento actualizado correctamente",
                payload: tratamientoActualizado
            });
        } catch (error) {
            next(error);
        }
        }

    async softDelete(req, res, next) {
        try {
            const { id } = req.params;
            await tratamientoService.softDelete(id);
            return res.status(200).json({
                ok: true,
                message: "Tratamiento desactivado correctamente"
            });
        } catch (error) {
            next(error);
        }
    }

}

export default new TratamientoController();