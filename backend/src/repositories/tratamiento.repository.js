import Tratamiento from "../models/tratamiento.model.js";

class TratamientoRepository {

    async create(tratamientoData) {
        return await Tratamiento.create(tratamientoData);
    }

    async findAll() {
        return await Tratamiento.find({ activo: true });
    }

    async findById(id) {
        return await Tratamiento.findById(id);
    }

    async findByNombre(nombre) {
        return await Tratamiento.findOne({ nombre });
    }

    async update(id, tratamientoData) {
        return await Tratamiento.findByIdAndUpdate(
            id,
            tratamientoData,
            {
                new: true
            }
        );
    }

    async softDelete(id) {
        return await Tratamiento.findByIdAndUpdate(
            id,
            { activo: false },
            {
                new: true
            }
        );
    }

}

export default new TratamientoRepository();