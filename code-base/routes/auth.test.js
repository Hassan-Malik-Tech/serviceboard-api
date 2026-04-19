"use strict";

const request = require("supertest");

const app = require("../app");
const db = require("../db");
const {
  commonBeforeAll,
  commonBeforeEach,
  commonAfterEach,
  commonAfterAll,
} = require("../_testCommon");

beforeAll(commonBeforeAll);
beforeEach(commonBeforeEach);
afterEach(commonAfterEach);
afterAll(commonAfterAll);

describe("POST /auth/token", function () {
  test("works", async function () {
    const resp = await request(app)
        .post("/auth/token")
        .send({
          username: "tech1",
          password: "password1",
        });

    expect(resp.statusCode).toEqual(200);
    expect(resp.body).toEqual({ token: expect.any(String) });
  });

  test("bad request with invalid data", async function () {
    const resp = await request(app)
        .post("/auth/token")
        .send({
          username: "tech1",
        });

    expect(resp.statusCode).toEqual(400);
  });
});

describe("POST /auth/register", function () {
  test("works", async function () {
    const resp = await request(app)
        .post("/auth/register")
        .send({
          username: "new-tech",
          password: "password123",
          firstName: "New",
          lastName: "Tech",
          email: "new-tech@test.com",
        });

    expect(resp.statusCode).toEqual(201);
    expect(resp.body).toEqual({ token: expect.any(String) });

    const result = await db.query(
          `SELECT username, role
           FROM users
           WHERE username = 'new-tech'`,
    );

    expect(result.rows).toEqual([{
      username: "new-tech",
      role: "technician",
    }]);
  });

  test("bad request on duplicate username", async function () {
    const resp = await request(app)
        .post("/auth/register")
        .send({
          username: "tech1",
          password: "password123",
          firstName: "Tech",
          lastName: "One",
          email: "dupe@test.com",
        });

    expect(resp.statusCode).toEqual(400);
  });
});
