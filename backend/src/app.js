import express from "express";
import cors from "cors";
import authRouter from "./routes/auth.routes.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import clienteRoutes from "./routes/cliente.routes.js";
import tratamientoRoutes from "./routes/tratamiento.routes.js";
import profesionalRoutes from "./routes/profesional.routes.js";
import horarioRoutes from "./routes/horario.routes.js";
import turnoRoutes from "./routes/turno.routes.js"
import agendaRoutes from "./routes/agenda.routes.js";
import dashboardRouter from "./routes/dashboard.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRouter )
app.use("/api/usuarios", userRoutes);
app.use("/api/clientes", clienteRoutes);
app.use("/api/tratamientos", tratamientoRoutes);
app.use("/api/profesionales", profesionalRoutes);
app.use("/api/horarios", horarioRoutes);
app.use("/api/turnos", turnoRoutes);
app.use("/api/agenda", agendaRoutes);
app.use("/api/dashboard", dashboardRouter);
app.use("/api/usuarios", userRoutes);

app.use(errorMiddleware);

app.get("/", (req, res) => {
    res.json({
        message: "API funcionando correctamente"
    });
});

export default app;