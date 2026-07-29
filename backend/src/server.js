import dotenv from "dotenv";
import app from "./app.js";
import ENVIROMENT from "./config/enviroment.js";
import connectToMongoDB from "./config/db.js";


dotenv.config();

const PORT = ENVIROMENT.PORT || 3000;

const startServer = async () => {
    await connectToMongoDB();


app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});
}

startServer()