import conexao from "../config/db.js";

export const getAllAlunos = async () => {
  let conn;
  try {
    conn = await conexao.getConnection();

    const [rows] = await conn.query("SELECT * FROM alunos");

    return rows;
  } finally {
    if (conn) conn.release();
  }
};

export const createAluno = async (dados) => {
  let conn;
  try {
    const { nome, cpf } = dados;

    conn = await conexao.getConnection();

    const [result] = await conn.query(
      "INSERT INTO alunos (nome, cpf) VALUES (?, ?)",
      [nome, cpf]
    );

    return result.insertId;
  } finally {
    if (conn) conn.release();
  }
};