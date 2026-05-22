import request from "supertest";
import app from "../app.js";

describe("Aluno", () => {

  test("GET /alunos", async () => {
    const response = await request(app).get("/alunos");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

});