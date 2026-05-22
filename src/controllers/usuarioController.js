import conexao from "../config/db.js";
import bcrypt from "bcryptjs";

export const listarUsuario = async (req, res) => {
    let conn;
    try {
        conn = await conexao.getConnection();

        const [usuarios] = await conn.query(
            "SELECT id, nome, email, perfil, criado_em FROM usuarios"
        );

        res.status(200).json(usuarios);
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao listar usuarios" });
    } finally {
        if (conn) conn.release();
    }
};

export const criarUsuario = async (req, res) => {
    let conn;

    try {
        const { nome, email, senha, perfil } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                mensagem: "Nome, email e senha são obrigatórios"
            });
        }

        conn = await conexao.getConnection();

        const [rows] = await conn.query(
            "SELECT * FROM usuarios WHERE email = ?",
            [email]
        );

        if (rows.length > 0) {
            return res.status(400).json({ mensagem: "Email já cadastrado" });
        }

        const senhaCriptografada = await bcrypt.hash(senha, 10);

        await conn.query(
            "INSERT INTO usuarios (nome, email, senha, perfil) VALUES (?, ?, ?, ?)",
            [nome, email, senhaCriptografada, perfil || "admin"]
        );

        res.status(201).json({ mensagem: "Usuário criado com sucesso" });
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao registrar", erro: error.message });
    } finally {
        if (conn) conn.release();
    }
};

export const atualizarUsuario = async (req, res) => {
    let conn;

    try {
        const { id } = req.params;
        const { nome, email, perfil } = req.body;

        conn = await conexao.getConnection();

        await conn.query(
            "UPDATE usuarios SET nome = ?, email = ?, perfil = ? WHERE id = ?",
            [nome, email, perfil, id]
        );

        res.status(200).json({ mensagem: "Usuário atualizado" });
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao atualizar usuário" });
    } finally {
        if (conn) conn.release();
    }
};

export const deletarUsuario = async (req, res) => {
    let conn;

    try {
        const { id } = req.params;

        conn = await conexao.getConnection();

        await conn.query(
            "DELETE FROM usuarios WHERE id = ?",
            [id]
        );

        res.status(200).json({ mensagem: "Usuário deletado" });
    } catch (error) {
        res.status(500).json({ mensagem: "Erro ao deletar usuário" });
    } finally {
        if (conn) conn.release();
    }
};