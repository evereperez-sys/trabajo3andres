const request = require("supertest");
const app = require("../app");

describe("GET /", () => {
  it("should return Hello from my app", async () => {
    const res = await request(app).get("/");

    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Hello from my api, It's got a new version");
  });
});