import bcrypt from "bcrypt";
import UserRepository from "../repositories/user.repositories.js";
import { ServerError } from "../utils/error.util.js";
import jwt from "jsonwebtoken";
import ENVIROMENT from "../config/enviroment.js";

class AuthService {
    //recibe userDatas
    async register(userData) {
        //busca si el mail ya existe
        const existingUser = await UserRepository.findByEmail(userData.email);
        //si existe lanza error
        if(existingUser){
            throw new ServerError("El email ya está registrado", 400);
        }
        
        //encipta contraseña
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        //crea un nuevo objeto con hash
        const userToCreate = {
            ...userData,
            password: hashedPassword
        };
        //guarda el usuario en mongodb
        const newUser = await UserRepository.create(userToCreate);
        //elimina contraseña de la respuesta
        const { password, ...userWithoutPassword } = newUser.toObject();
        //devuelve el usuario
        return userWithoutPassword;
    }

    async login(email, password){
        //busca el mail
        const user = await UserRepository.findByEmail(email);
        //verifica que exista el mail
        if (!user) {
            throw new ServerError("Email o contraseña incorrectos", 401);
        }
        //compara contraseña
        const isValidPassword = await bcrypt.compare(
        password,
        user.password
        );
        //si es incorrecta
        if (!isValidPassword) {
            throw new ServerError("Email o contraseña incorrectos", 401);
        }
        //actualizar ultimo login
        await UserRepository.updateLastLogin(user._id);
        //generar el JWT
        const token = jwt.sign(
            {
                id: user._id,
                rol: user.rol
            },
                ENVIROMENT.JWT_SECRET,
            {
                expiresIn: "24h"
            }
        );
        //no devolver la contraseña
        const { password: _, ...userWithoutPassword } = user.toObject();
        //devolver respuesta sin contraseña
        return {
            token,
            user: userWithoutPassword
        };
    }


}

export default new AuthService();