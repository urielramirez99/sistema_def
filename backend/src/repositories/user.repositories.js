import User from "../models/user.model.js";

class UserRepository {
    async create(userData) {
        const user = new User(userData);
        const savedUser = await user.save();

        return savedUser;
    }

    async findByEmail(email){
        return await User.findOne({ email });
    }

    async findById(id){
        return await User.findById(id);
    }

    async findAll(filter = {}) {
    return await User.find(filter);
    }

    async findProfesionalesDisponibles() {
    return this.findAll({
        rol: "profesional",
        activo: true
    });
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

}



export default new UserRepository();