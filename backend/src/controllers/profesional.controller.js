import ProfesionalService from "../services/profesional.service.js";

class ProfesionalController {

    async create(req, res, next) {
        try {
            const profesionalData = req.body;

            const newProfesional = await ProfesionalService.create(profesionalData);

            return res.status(201).json({
                ok: true,
                message: "Profesional creado correctamente",
                payload: newProfesional
            });

        } catch (error) {
            next(error);
        }
    }

    async findAll(req, res, next) {
        try {

            const profesionales = await ProfesionalService.findAll();

            return res.status(200).json({
                ok: true,
                payload: profesionales
            });

        } catch (error) {
            next(error);
        }
    }

    async findById(req, res, next) {
        try {

            const { id } = req.params;

            const profesional = await ProfesionalService.findById(id);

            return res.status(200).json({
                ok: true,
                payload: profesional
            });

        } catch (error) {
            next(error);
        }
    }

    async update(req, res, next) {
        try {

            const { id } = req.params;

            const profesionalActualizado = await ProfesionalService.update(
                id,
                req.body
            );

            return res.status(200).json({
                ok: true,
                message: "Profesional actualizado correctamente",
                payload: profesionalActualizado
            });

        } catch (error) {
            next(error);
        }
    }

    async softDelete(req, res, next) {
        try {

            const { id } = req.params;

            await ProfesionalService.softDelete(id);

            return res.status(200).json({
                ok: true,
                message: "Profesional desactivado correctamente"
            });

        } catch (error) {
            next(error);
        }
    }

}

export default new ProfesionalController();