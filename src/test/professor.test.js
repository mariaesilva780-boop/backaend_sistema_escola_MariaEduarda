import request from "supertest";
import app from "../app.js";

describe("Professor", () => {

  test("GET /professores", async () => {
    const response = await request(app).get("/professores");

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

});