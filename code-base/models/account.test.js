"use strict";

const db = require("../db");
const { BadRequestError, NotFoundError } = require("../expressError");
const Account = require("./account");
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

describe("Account.create", function () {
  const newAccount = {
    handle: "beacon-logistics",
    name: "Beacon Logistics",
    industry: "logistics",
    city: "London",
    serviceTier: "priority",
    isActive: true,
  };

  test("works", async function () {
    const account = await Account.create(newAccount);
    expect(account).toEqual(newAccount);

    const result = await db.query(
          `SELECT handle,
                  name,
                  industry,
                  city,
                  service_tier,
                  is_active
           FROM accounts
           WHERE handle = 'beacon-logistics'`,
    );

    expect(result.rows).toEqual([{
      handle: "beacon-logistics",
      name: "Beacon Logistics",
      industry: "logistics",
      city: "London",
      service_tier: "priority",
      is_active: true,
    }]);
  });

  test("throws on duplicate", async function () {
    await expect(Account.create({
      handle: "acme-facilities",
      name: "Acme Copy",
      industry: "manufacturing",
      city: "Toronto",
      serviceTier: "basic",
      isActive: true,
    })).rejects.toThrow(BadRequestError);
  });
});

describe("Account.findAll", function () {
  test("works", async function () {
    const accounts = await Account.findAll();
    expect(accounts).toEqual([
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
    ]);
  });
});

describe("Account.get", function () {
  test("works", async function () {
    const account = await Account.get("acme-facilities");
    expect(account).toEqual({
      handle: "acme-facilities",
      name: "Acme Facilities",
      industry: "manufacturing",
      city: "Toronto",
      serviceTier: "enterprise",
      isActive: true,
    });
  });

  test("not found", async function () {
    await expect(Account.get("missing-account")).rejects.toThrow(NotFoundError);
  });
});

describe("Account.update", function () {
  test("works", async function () {
    const account = await Account.update("acme-facilities", {
      city: "Etobicoke",
      serviceTier: "priority",
    });

    expect(account).toEqual({
      handle: "acme-facilities",
      name: "Acme Facilities",
      industry: "manufacturing",
      city: "Etobicoke",
      serviceTier: "priority",
      isActive: true,
    });
  });

  test("not found", async function () {
    await expect(Account.update("missing-account", { city: "Nowhere" }))
        .rejects.toThrow(NotFoundError);
  });
});

describe("Account.remove", function () {
  test("works", async function () {
    await Account.remove("summit-retail");
    const result = await db.query(
        `SELECT handle FROM accounts WHERE handle = 'summit-retail'`,
    );
    expect(result.rows.length).toEqual(0);
  });

  test("not found", async function () {
    await expect(Account.remove("missing-account")).rejects.toThrow(NotFoundError);
  });
});
