import request from "supertest";
import app from "../app.js";

describe("Disciplina", () => {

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

  test("GET /disciplinas", async () => {
    const response = await request(app)
      .get("/disciplinas")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

});