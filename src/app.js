import express from "express";

import authRoutes from "./routes/authRoute.js";
import usuarioRoutes from "./routes/usuarioRoute.js";
import alunoRoutes from "./routes/alunoRoute.js";
import professorRoutes from "./routes/professorRoute.js";
import turmaRoutes from "./routes/turmaRoute.js";
import disciplinaRoutes from "./routes/disciplinaRoute.js";
import notaRoutes from "./routes/notaRoute.js";

const app = express();

app.use(express.json());

// ROTAS (isso aqui é o que está faltando ou errado no seu projeto)
app.use("/auth", authRoutes);
app.use("/usuarios", usuarioRoutes);
app.use("/alunos", alunoRoutes);
app.use("/professores", professorRoutes);
app.use("/turmas", turmaRoutes);
app.use("/disciplinas", disciplinaRoutes);
app.use("/notas", notaRoutes);

export default app;