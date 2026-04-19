"use strict";

const Site = require("./site");
const { NotFoundError } = require("../expressError");
const {
  commonBeforeAll,
  commonBeforeEach,
  commonAfterEach,
  commonAfterAll,
  testSiteIds,
} = require("../_testCommon");

beforeAll(commonBeforeAll);
beforeEach(commonBeforeEach);
afterEach(commonAfterEach);
afterAll(commonAfterAll);

describe("Site.findAll", function () {
  test("works without an account filter", async function () {
    const sites = await Site.findAll();
    expect(sites).toEqual([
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

  test("works with an account filter", async function () {
    const sites = await Site.findAll("northwind-health");
    expect(sites).toEqual([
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
});

describe("Site.get", function () {
  test("works", async function () {
    const site = await Site.get(testSiteIds.acmeWest);
    expect(site).toEqual({
      id: testSiteIds.acmeWest,
      accountHandle: "acme-facilities",
      accountName: "Acme Facilities",
      label: "Acme West Plant",
      city: "Toronto",
      state: "ON",
      timezone: "America/Toronto",
      isActive: true,
    });
  });

  test("not found", async function () {
    await expect(Site.get(999999)).rejects.toThrow(NotFoundError);
  });
});
