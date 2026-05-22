import conexao from "../config/db.js";

export const getAllDisciplinas = async () => {
  let conn;
  try {
    conn = await conexao.getConnection();

    const [rows] = await conn.query("SELECT * FROM disciplinas");

    return rows;
  } finally {
    if (conn) conn.release();
  }
};

export const createDisciplina = async (disciplina) => {
  let conn;
  try {
    const { nome } = disciplina;

    conn = await conexao.getConnection();

    const [result] = await conn.query(
      "INSERT INTO disciplinas (nome) VALUES (?)",
      [nome]
    );

    return result.insertId;
  } finally {
    if (conn) conn.release();
  }
};