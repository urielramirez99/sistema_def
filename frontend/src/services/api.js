import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// Agrega automáticamente el JWT a todas las peticiones
api.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;

});

// Manejo global de errores
api.interceptors.response.use(

    (response) => response,

    (error) => {

        if (error.response?.status === 401) {

            console.warn("La sesión expiró.");

            localStorage.removeItem("token");
            localStorage.removeItem("user");

            window.location.replace("/login");
        }

        return Promise.reject(error);
    }

);

export default api;