import User from "../models/user.model.js";

class UserRepository {

    async create(userData) {
        return await User.create(userData);
    }

    async findAll(filter = {}) {
        return await User.find(filter)
            .select("-password")
            .sort({
                apellido: 1,
                nombre: 1
            });
    }
    
    async findById(id) {
        return await User.findById(id)
            .select("-password");
    }
    

    async findByEmail(email) {
        return await User.findOne({ email });
    }

    async update(id, userData) {
        return await User.findByIdAndUpdate(
            id,
            userData,
            {
                new: true
            }
        ).select("-password");
    }

    async softDelete(id) {
    return await User.findByIdAndUpdate(
        id,
        {
            activo: false
        },
        {
            new: true
        }
    ).select("-password");
    }

    async updateLastLogin(id) {
        return await User.findByIdAndUpdate(
            id,
            {
                ultimoLogin: new Date()
            },
            {
                new: true
            }
        );
    }

    async findProfesionalesDisponibles() {
        return await User.find({
            rol: "profesional",
            activo: true
        }).sort({
            apellido: 1,
            nombre: 1
        });
    }

}

export default new UserRepository();