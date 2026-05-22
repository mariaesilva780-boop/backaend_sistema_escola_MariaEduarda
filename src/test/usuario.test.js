import request from "supertest";
import app from "../app.js";
import conexao from "../config/db.js";

describe("Teste de usuarios", () => {

  let token;

  beforeAll(async () => {
    const login = await request(app)
      .post("/auth/login")
      .send({
        email: "admin@teste.com",
        senha: "123"
      });

    token = login.body.token;
  });

  afterAll(async () => {
    await conexao.end();
  });

  test("GET /usuarios", async () => {

    const response = await request(app)
      .get("/usuarios")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("POST /usuarios", async () => {

    const email = `teste${Date.now()}@email.com`;

    const postResponse = await request(app)
      .post("/usuarios")
      .set("Authorization", `Bearer ${token}`)
      .send({
        nome: "Teste Usuario",
        email,
        senha: "123456",
        perfil: "admin"
      });

    expect([200, 201]).toContain(postResponse.status);

    const usuarios = await request(app)
      .get("/usuarios")
      .set("Authorization", `Bearer ${token}`);

    const ultimo = usuarios.body[usuarios.body.length - 1];

    expect(ultimo).toBeDefined();

    if (ultimo?.id) {
      await request(app)
        .delete(`/usuarios/${ultimo.id}`)
        .set("Authorization", `Bearer ${token}`);
    }
  });

  test("PUT /usuarios/:id", async () => {

    const email = `update${Date.now()}@email.com`;

    await request(app)
      .post("/usuarios")
      .set("Authorization", `Bearer ${token}`)
      .send({
        nome: "Usuario Update",
        email,
        senha: "123456",
        perfil: "admin"
      });

    const usuarios = await request(app)
      .get("/usuarios")
      .set("Authorization", `Bearer ${token}`);

    const ultimo = usuarios.body[usuarios.body.length - 1];

    const response = await request(app)
      .put(`/usuarios/${ultimo.id}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        nome: "Atualizado",
        email: `novo${Date.now()}@email.com`,
        perfil: "admin"
      });

    expect(response.status).toBe(200);

    await request(app)
      .delete(`/usuarios/${ultimo.id}`)
      .set("Authorization", `Bearer ${token}`);
  });

  test("DELETE /usuarios/:id", async () => {

    const email = `delete${Date.now()}@email.com`;

    await request(app)
      .post("/usuarios")
      .set("Authorization", `Bearer ${token}`)
      .send({
        nome: "Delete User",
        email,
        senha: "123456",
        perfil: "admin"
      });

    const usuarios = await request(app)
      .get("/usuarios")
      .set("Authorization", `Bearer ${token}`);

    const ultimo = usuarios.body[usuarios.body.length - 1];

    const response = await request(app)
      .delete(`/usuarios/${ultimo.id}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
  });

});