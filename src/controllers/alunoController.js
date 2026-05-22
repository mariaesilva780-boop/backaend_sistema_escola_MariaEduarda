import * as alunoModel from "../models/alunoModel.js";

// Listar alunos
export const listarAlunos = async (req, res) => {
    try {
        const alunos = await alunoModel.getAllAlunos();

        res.status(200).json(alunos);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Erro ao buscar alunos."
        });
    }
};

// Cadastrar aluno
export const cadastrarAluno = async (req, res) => {
    try {
        const dados = req.body;

        if (!dados.nome || !dados.cpf) {
            return res.status(400).json({
                error: "Nome e CPF são obrigatórios."
            });
        }

        const id = await alunoModel.createAluno(dados);

        res.status(201).json({
            message: "Aluno cadastrado com sucesso!",
            id
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: "Erro ao cadastrar aluno."
        });
    }
};