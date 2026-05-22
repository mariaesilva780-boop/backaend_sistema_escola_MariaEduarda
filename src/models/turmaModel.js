import conexao from "../config/db.js";

export const getAllTurmas = async () => {
  let conn;
  try {
    conn = await conexao.getConnection();

    const [rows] = await conn.query("SELECT * FROM turmas");

    return rows;
  } finally {
    if (conn) conn.release();
  }
};

export const createTurma = async (turma) => {
  let conn;
  try {
    const { nome_turma, ano } = turma;

    conn = await conexao.getConnection();

    const [result] = await conn.query(
      "INSERT INTO turmas (nome_turma, ano) VALUES (?, ?)",
      [nome_turma, ano]
    );

    return result.insertId;
  } finally {
    if (conn) conn.release();
  }
};