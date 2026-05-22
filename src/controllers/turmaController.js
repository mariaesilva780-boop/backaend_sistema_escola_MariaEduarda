// src/controllers/turmaController.js

export const listarTurmas = async (req, res) => {
    try {
        // Por enquanto, apenas uma resposta de teste
        res.status(200).json({ msg: "Rota de listar turmas funcionando!" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

export const cadastrarTurma = async (req, res) => {
    try {
        const dados = req.body;
        // Aqui você adicionaria a chamada para o Model depois
        res.status(201).json({ 
            message: "Turma cadastrada com sucesso (Simulado)!", 
            dados: dados 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};