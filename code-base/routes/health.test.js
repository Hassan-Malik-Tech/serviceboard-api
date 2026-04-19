"use strict";

const request = require("supertest");

const app = require("../app");
const db = require("../db");

describe("GET /health", function () {
  test("works without auth", async function () {
    const resp = await request(app).get("/health");
    expect(resp.statusCode).toEqual(200);
    expect(resp.body).toEqual({ ok: true });
  });
});

describe("GET /ready", function () {
  test("works without auth when the database is reachable", async function () {
    const resp = await request(app).get("/ready");
    expect(resp.statusCode).toEqual(200);
    expect(resp.body).toEqual({
      ok: true,
      checks: { db: "up" },
    });
  });
});

afterAll(async function () {
  await db.end();
});
