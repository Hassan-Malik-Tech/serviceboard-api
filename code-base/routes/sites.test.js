"use strict";

const request = require("supertest");

const app = require("../app");
const {
  commonBeforeAll,
  commonBeforeEach,
  commonAfterEach,
  commonAfterAll,
  techToken,
  testSiteIds,
} = require("../_testCommon");

beforeAll(commonBeforeAll);
beforeEach(commonBeforeEach);
afterEach(commonAfterEach);
afterAll(commonAfterAll);

describe("GET /sites", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .get("/sites")
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.statusCode).toEqual(200);
    expect(resp.body.sites).toEqual([
      {
        id: testSiteIds.acmeDock,
        accountHandle: "acme-facilities",
        label: "Acme North Dock",
        city: "Mississauga",
        state: "ON",
        timezone: "America/Toronto",
        isActive: true,
      },
      {
        id: testSiteIds.acmeWest,
        accountHandle: "acme-facilities",
        label: "Acme West Plant",
        city: "Toronto",
        state: "ON",
        timezone: "America/Toronto",
        isActive: true,
      },
      {
        id: testSiteIds.northwindClinic,
        accountHandle: "northwind-health",
        label: "Northwind Clinic",
        city: "Ottawa",
        state: "ON",
        timezone: "America/Toronto",
        isActive: true,
      },
      {
        id: testSiteIds.northwindLab,
        accountHandle: "northwind-health",
        label: "Northwind Lab",
        city: "Kanata",
        state: "ON",
        timezone: "America/Toronto",
        isActive: true,
      },
    ]);
  });

  test("supports accountHandle narrowing", async function () {
    const resp = await request(app)
        .get("/sites")
        .query({ accountHandle: "acme-facilities" })
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.body.sites).toHaveLength(2);
    expect(resp.body.sites[0].accountHandle).toEqual("acme-facilities");
  });
});

describe("GET /sites/:id", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .get(`/sites/${testSiteIds.acmeWest}`)
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.body).toEqual({
      site: {
        id: testSiteIds.acmeWest,
        accountHandle: "acme-facilities",
        accountName: "Acme Facilities",
        label: "Acme West Plant",
        city: "Toronto",
        state: "ON",
        timezone: "America/Toronto",
        isActive: true,
      },
    });
  });
});
