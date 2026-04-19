"use strict";

const request = require("supertest");

const app = require("../app");
const User = require("../models/user");
const {
  commonBeforeAll,
  commonBeforeEach,
  commonAfterEach,
  commonAfterAll,
  techToken,
} = require("../_testCommon");

beforeAll(commonBeforeAll);
beforeEach(commonBeforeEach);
afterEach(commonAfterEach);
afterAll(commonAfterAll);

describe("POST /users", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .post("/users")
        .send({
          username: "dispatch-new",
          password: "password123",
          firstName: "Dispatch",
          lastName: "New",
          email: "dispatch-new@test.com",
          role: "dispatcher",
          isActive: true,
        })
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.statusCode).toEqual(201);
    expect(resp.body).toEqual({
      user: {
        username: "dispatch-new",
        firstName: "Dispatch",
        lastName: "New",
        email: "dispatch-new@test.com",
        role: "dispatcher",
        isActive: true,
      },
      token: expect.any(String),
    });
  });

  test("unauth for anon", async function () {
    const resp = await request(app)
        .post("/users")
        .send({
          username: "dispatch-new",
          password: "password123",
          firstName: "Dispatch",
          lastName: "New",
          email: "dispatch-new@test.com",
          role: "dispatcher",
          isActive: true,
        });

    expect(resp.statusCode).toEqual(401);
  });
});

describe("GET /users", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .get("/users")
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.statusCode).toEqual(200);
    expect(resp.body.users).toEqual([
      {
        username: "admin1",
        firstName: "Admin",
        lastName: "One",
        email: "admin1@test.com",
        role: "admin",
        isActive: true,
      },
      {
        username: "dispatcher1",
        firstName: "Dispatch",
        lastName: "One",
        email: "dispatcher1@test.com",
        role: "dispatcher",
        isActive: true,
      },
      {
        username: "inactive1",
        firstName: "Inactive",
        lastName: "Tech",
        email: "inactive1@test.com",
        role: "technician",
        isActive: false,
      },
      {
        username: "manager1",
        firstName: "Manager",
        lastName: "One",
        email: "manager1@test.com",
        role: "manager",
        isActive: true,
      },
      {
        username: "tech1",
        firstName: "Tech",
        lastName: "One",
        email: "tech1@test.com",
        role: "technician",
        isActive: true,
      },
      {
        username: "tech2",
        firstName: "Tech",
        lastName: "Two",
        email: "tech2@test.com",
        role: "technician",
        isActive: true,
      },
    ]);
  });
});

describe("GET /users/:username", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .get("/users/manager1")
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.body).toEqual({
      user: {
        username: "manager1",
        firstName: "Manager",
        lastName: "One",
        email: "manager1@test.com",
        role: "manager",
        isActive: true,
      },
    });
  });
});

describe("PATCH /users/:username", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .patch("/users/tech1")
        .send({ firstName: "Updated" })
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.body).toEqual({
      user: {
        username: "tech1",
        firstName: "Updated",
        lastName: "One",
        email: "tech1@test.com",
        role: "technician",
        isActive: true,
      },
    });
  });

  test("can set a new password", async function () {
    await request(app)
        .patch("/users/tech1")
        .send({ password: "new-password1" })
        .set("authorization", `Bearer ${techToken}`);

    const authenticated = await User.authenticate("tech1", "new-password1");
    expect(authenticated.username).toEqual("tech1");
  });
});

describe("DELETE /users/:username", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .delete("/users/tech2")
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.body).toEqual({ deleted: "tech2" });
  });
});
