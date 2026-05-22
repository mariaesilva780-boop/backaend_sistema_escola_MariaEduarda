import conexao from "../config/db.js";

export const getAllNotas = async () => {
  let conn;
  try {
    conn = await conexao.getConnection();

    const [rows] = await conn.query("SELECT * FROM notas");

    return rows;
  } finally {
    if (conn) conn.release();
  }
};

export const createNota = async (nota) => {
  let conn;
  try {
    const { aluno_id, disciplina_id, nota: valor } = nota;

    conn = await conexao.getConnection();

    await conn.query(
      "INSERT INTO notas (aluno_id, disciplina_id, nota) VALUES (?, ?, ?)",
      [aluno_id, disciplina_id, valor]
    );

    return true;
  } finally {
    if (conn) conn.release();
  }
};
