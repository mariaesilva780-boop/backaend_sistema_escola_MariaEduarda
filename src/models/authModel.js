import conexao from "../config/db.js";

export const findUserByEmail = async (email) => {
  let conn;
  try {
    conn = await conexao.getConnection();

    const [rows] = await conn.query(
      "SELECT * FROM usuarios WHERE email = ?",
      [email]
    );

    return rows[0];
  } finally {
    if (conn) conn.release();
  }
};