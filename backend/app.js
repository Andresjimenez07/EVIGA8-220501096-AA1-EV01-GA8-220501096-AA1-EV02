import express from 'express';
import dotenv from "dotenv";
import cors from 'cors'; 
import { sequelize, connectDB } from './config/database.js'; 
import userRoutes from './routes/user.routes.js';

const PORT = process.env.PORT || 4000;
const app = express();

dotenv.config();

app.use(cors({
  origin: "http://127.0.0.1:5500"  // la URL donde corre tu frontend
}));


app.use(express.json());

app.get("/", (_req, res) => {
    res.send("Servidor funcionando...");
});

// Rutas
app.use('/api/users', userRoutes);

// Conexión a la base de datos
const start = async () => {
    await connectDB();
    await sequelize.sync({ alter: true, force: false });

    app.listen(PORT, () => {
        console.log(`Servidor desplegado en http://localhost:${PORT}`);
    });
};
start();
