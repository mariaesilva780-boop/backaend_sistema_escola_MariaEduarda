import * as professorModel from "../models/professorModel.js";

// Verifique se a palavra "export" está aqui no início da linha!
export const cadastrarProfessor = async (req, res) => {
    try {
        const { nome, email, especialidade } = req.body;

        // Validação simples
        if (!nome || !email) {
            return res.status(400).json({ error: "Nome e Email são obrigatórios" });
        }

        const id = await professorModel.createProfessor({ nome, email, especialidade });
        res.status(201).json({ message: "Professor cadastrado com sucesso!", id });
    } catch (error) {
        res.status(500).json({ error: "Erro interno: " + error.message });
    }
};

export const listarProfessores = async (req, res) => {
    try {
        const professores = await professorModel.getAllProfessores();
        res.status(200).json(professores);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const atualizarProfessor = async (req, res) => {
    res.status(200).json({ message: "Função de atualizar ainda não implementada" });
};

export const deletarProfessor = async (req, res) => {
    res.status(200).json({ message: "Função de deletar ainda não implementada" });
};