import request from "supertest";
import app from "../app.js";

describe("Notas", () => {

  test("GET /notas", async () => {
    const response = await request(app).get("/notas");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

});