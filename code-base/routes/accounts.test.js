"use strict";

const request = require("supertest");

const app = require("../app");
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

describe("POST /accounts", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .post("/accounts")
        .send({
          handle: "beacon-logistics",
          name: "Beacon Logistics",
          industry: "logistics",
          city: "London",
          serviceTier: "priority",
          isActive: true,
        })
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.statusCode).toEqual(201);
    expect(resp.body).toEqual({
      account: {
        handle: "beacon-logistics",
        name: "Beacon Logistics",
        industry: "logistics",
        city: "London",
        serviceTier: "priority",
        isActive: true,
      },
    });
  });

  test("unauth for anon", async function () {
    const resp = await request(app)
        .post("/accounts")
        .send({
          handle: "beacon-logistics",
          name: "Beacon Logistics",
          industry: "logistics",
          city: "London",
          serviceTier: "priority",
        });

    expect(resp.statusCode).toEqual(401);
  });
});

describe("GET /accounts", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .get("/accounts")
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.statusCode).toEqual(200);
    expect(resp.body).toEqual({
      accounts: [
        {
          handle: "acme-facilities",
          name: "Acme Facilities",
          industry: "manufacturing",
          city: "Toronto",
          serviceTier: "enterprise",
          isActive: true,
        },
        {
          handle: "northwind-health",
          name: "Northwind Health",
          industry: "healthcare",
          city: "Ottawa",
          serviceTier: "priority",
          isActive: true,
        },
        {
          handle: "summit-retail",
          name: "Summit Retail",
          industry: "retail",
          city: "Hamilton",
          serviceTier: "basic",
          isActive: false,
        },
      ],
    });
  });
});

describe("GET /accounts/:handle", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .get("/accounts/acme-facilities")
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.body).toEqual({
      account: {
        handle: "acme-facilities",
        name: "Acme Facilities",
        industry: "manufacturing",
        city: "Toronto",
        serviceTier: "enterprise",
        isActive: true,
      },
    });
  });
});

describe("PATCH /accounts/:handle", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .patch("/accounts/acme-facilities")
        .send({ city: "Scarborough" })
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.body).toEqual({
      account: {
        handle: "acme-facilities",
        name: "Acme Facilities",
        industry: "manufacturing",
        city: "Scarborough",
        serviceTier: "enterprise",
        isActive: true,
      },
    });
  });
});

describe("DELETE /accounts/:handle", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .delete("/accounts/summit-retail")
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.body).toEqual({ deleted: "summit-retail" });
  });
});
