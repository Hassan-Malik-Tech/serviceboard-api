"use strict";

const db = require("../db");
const { BadRequestError, NotFoundError, UnauthorizedError } = require("../expressError");
const User = require("./user");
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

describe("User.authenticate", function () {
  test("works", async function () {
    const user = await User.authenticate("tech1", "password1");
    expect(user).toEqual({
      username: "tech1",
      firstName: "Tech",
      lastName: "One",
      email: "tech1@test.com",
      role: "technician",
      isActive: true,
    });
  });

  test("unauthorized with bad password", async function () {
    await expect(User.authenticate("tech1", "bad-password"))
        .rejects.toThrow(UnauthorizedError);
  });
});

describe("User.register", function () {
  test("works", async function () {
    const user = await User.register({
      username: "dispatcher2",
      password: "password123",
      firstName: "Dispatch",
      lastName: "Two",
      email: "dispatcher2@test.com",
      role: "dispatcher",
      isActive: true,
    });

    expect(user).toEqual({
      username: "dispatcher2",
      firstName: "Dispatch",
      lastName: "Two",
      email: "dispatcher2@test.com",
      role: "dispatcher",
      isActive: true,
    });
  });

  test("throws on duplicate", async function () {
    await expect(User.register({
      username: "tech1",
      password: "password123",
      firstName: "Tech",
      lastName: "Duplicate",
      email: "dupe@test.com",
      role: "technician",
      isActive: true,
    })).rejects.toThrow(BadRequestError);
  });
});

describe("User.findAll", function () {
  test("works", async function () {
    const users = await User.findAll();
    expect(users).toEqual([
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

describe("User.get", function () {
  test("works", async function () {
    const user = await User.get("manager1");
    expect(user).toEqual({
      username: "manager1",
      firstName: "Manager",
      lastName: "One",
      email: "manager1@test.com",
      role: "manager",
      isActive: true,
    });
  });

  test("not found", async function () {
    await expect(User.get("missing-user")).rejects.toThrow(NotFoundError);
  });
});

describe("User.update", function () {
  test("works", async function () {
    const user = await User.update("tech1", {
      firstName: "Updated",
      email: "updated-tech1@test.com",
      role: "dispatcher",
    });

    expect(user).toEqual({
      username: "tech1",
      firstName: "Updated",
      lastName: "One",
      email: "updated-tech1@test.com",
      role: "dispatcher",
      isActive: true,
    });
  });

  test("hashes password", async function () {
    await User.update("tech1", { password: "new-password1" });
    const authenticated = await User.authenticate("tech1", "new-password1");
    expect(authenticated.username).toEqual("tech1");
  });

  test("not found", async function () {
    await expect(User.update("missing-user", { firstName: "Nope" }))
        .rejects.toThrow(NotFoundError);
  });
});

describe("User.remove", function () {
  test("works", async function () {
    await User.remove("tech2");
    const result = await db.query(
        `SELECT username FROM users WHERE username = 'tech2'`,
    );
    expect(result.rows.length).toEqual(0);
  });

  test("not found", async function () {
    await expect(User.remove("missing-user")).rejects.toThrow(NotFoundError);
  });
});
