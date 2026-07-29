import { ServerError } from "../utils/error.util.js";

const errorMiddleware = (error, req, res, next) => {

    if (error instanceof ServerError) {
        return res.status(error.status).json({
            ok: false,
            message: error.message
        });
    }

    console.error(error);

    return res.status(500).json({
        ok: false,
        message: "Error interno del servidor"
    });
};

export default errorMiddleware;