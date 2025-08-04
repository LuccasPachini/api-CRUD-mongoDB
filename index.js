import express from "express";
import router from "./userRoutes.js";

const app = express();

app.use(express.json());
app.use('/', router);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));