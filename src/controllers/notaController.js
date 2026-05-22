import conexao from "../config/db.js";

export const listarNotas = async (req, res) => {
  let conn;
  try {
    conn = await conexao.getConnection();

    const [rows] = await conn.query("SELECT * FROM notas");

    return res.status(200).json(rows);
  } catch (error) {
    return res.status(500).json({ mensagem: "Erro ao listar notas" });
  } finally {
    if (conn) conn.release();
  }
};

export const cadastrarNota = async (req, res) => {
  let conn;

  try {
    const { aluno_id, disciplina_id, nota } = req.body;

    if (!aluno_id || !disciplina_id || nota === undefined) {
      return res.status(400).json({ mensagem: "Campos obrigatórios" });
    }

    conn = await conexao.getConnection();

    await conn.query(
      "INSERT INTO notas (aluno_id, disciplina_id, nota) VALUES (?, ?, ?)",
      [aluno_id, disciplina_id, nota]
    );

    return res.status(201).json({ mensagem: "Nota cadastrada" });

  } catch (error) {
    return res.status(500).json({ mensagem: "Erro ao cadastrar nota" });
  } finally {
    if (conn) conn.release();
  }
};