import conexao from "../config/db.js";

export const getAllProfessores = async () => {
  let conn;
  try {
    conn = await conexao.getConnection();

    const [rows] = await conn.query("SELECT * FROM professores");

    return rows;
  } finally {
    if (conn) conn.release();
  }
};

export const createProfessor = async (professor) => {
  let conn;
  try {
    const { nome, email, especialidade } = professor;

    conn = await conexao.getConnection();

    const [result] = await conn.query(
      "INSERT INTO professores (nome, email, especialidade) VALUES (?, ?, ?)",
      [nome, email, especialidade || null]
    );

    return result.insertId;
  } finally {
    if (conn) conn.release();
  }
};