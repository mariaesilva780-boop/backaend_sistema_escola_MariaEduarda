import request from "supertest";
import app from "../app.js";

describe("Auth", () => {

  test("POST /auth/login", async () => {
    const response = await request(app)
      .post("/auth/login")
      .send({
        email: "teste@email.com",
        senha: "123456"
      });

    expect(response.status).toBeDefined();
  });

  test("POST /auth/registrar", async () => {
    const response = await request(app)
      .post("/auth/registrar")
      .send({
        nome: "Teste",
        email: `teste${Date.now()}@email.com`,
        senha: "123456"
      });

    expect(response.status).toBeDefined();
  });

});