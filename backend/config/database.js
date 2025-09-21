import dotenv from "dotenv";
import { Sequelize } from 'sequelize';

dotenv.config();

console.log({
    DB_USER: process.env.DB_USER,
    DB_PASSWORD: process.env.DB_PASSWORD
});

export const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT, // 👈 Aquí debe usar el puerto del .env
    dialect: 'postgres',
    logging: false
  }
);

export const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("Conectado a la DDBB");
    } catch (error) {
        console.log("Error al conectar a la base de datos:", error);
    }
};