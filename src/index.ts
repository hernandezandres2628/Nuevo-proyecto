import "dotenv/config";  // ← ESTO CARGA LAS VARIABLES DE .env
import express from "express";
import { prisma } from "./services/prisma.js";

const app = express();
app.use(express.json()); // Permite recibir datos en formato JSON

// RUTAS AQUÍ - antes de listen()
app.post("/users", async (req, res) => {
    const { name, email } = req.body;
    const user = await prisma.user.create({ data: { name, email } });
    res.json(user);
});

app.get("/users", async (req, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
});

app.put("/users/:id", async (req, res) => {
    const { id } = req.params;
    const { name, email } = req.body;
    const user = await prisma.user.update({
    where: { id: Number(id) },
    data: { name, email }
    });
    res.json(user);
});

app.delete("/users/:id", async (req, res) => {
    const { id } = req.params;
    await prisma.user.delete({ where: { id: Number(id) } });
    res.json({ message: "Usuario eliminado" });
});

// SERVER LISTEN AQUÍ - al final
app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
