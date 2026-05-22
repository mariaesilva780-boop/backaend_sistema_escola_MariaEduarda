import conexao from "../config/db.js";

// LISTAR
export const getAllUsuarios = async () => {
  let conn;
  try {
    conn = await conexao.getConnection();

    const [rows] = await conn.query(
      "SELECT id, nome, email, perfil, criado_em FROM usuarios"
    );

    return rows;
  } finally {
    if (conn) conn.release();
  }
};

// BUSCAR POR EMAIL
export const getUsuarioByEmail = async (email) => {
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

// CRIAR
export const createUsuario = async (usuario) => {
  let conn;
  try {
    const { nome, email, senha, perfil } = usuario;

    conn = await conexao.getConnection();

    const [result] = await conn.query(
      "INSERT INTO usuarios (nome, email, senha, perfil) VALUES (?, ?, ?, ?)",
      [nome, email, senha, perfil || "admin"]
    );

    return result.insertId;
  } finally {
    if (conn) conn.release();
  }
};

// ATUALIZAR
export const updateUsuario = async (id, usuario) => {
  let conn;
  try {
    const { nome, email, perfil } = usuario;

    conn = await conexao.getConnection();

    await conn.query(
      "UPDATE usuarios SET nome = ?, email = ?, perfil = ? WHERE id = ?",
      [nome, email, perfil, id]
    );

    return true;
  } finally {
    if (conn) conn.release();
  }
};

// DELETAR
export const deleteUsuario = async (id) => {
  let conn;
  try {
    conn = await conexao.getConnection();

    await conn.query("DELETE FROM usuarios WHERE id = ?", [id]);

    return true;
  } finally {
    if (conn) conn.release();
  }
};