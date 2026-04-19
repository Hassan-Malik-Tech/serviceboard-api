"use strict";

const request = require("supertest");

const app = require("../app");
const {
  commonBeforeAll,
  commonBeforeEach,
  commonAfterEach,
  commonAfterAll,
  techToken,
  dispatcherToken,
  testSiteIds,
  testWorkOrderIds,
} = require("../_testCommon");

beforeAll(commonBeforeAll);
beforeEach(commonBeforeEach);
afterEach(commonAfterEach);
afterAll(commonAfterAll);

describe("POST /work-orders", function () {
  test("works for any logged in user in the current codebase", async function () {
    const resp = await request(app)
        .post("/work-orders")
        .send({
          siteId: testSiteIds.northwindLab,
          title: "Generator monthly check",
          description: "Run generator under load for 15 minutes.",
          status: "open",
          priority: "normal",
          openedBy: "tech1",
          assignedTo: "tech2",
          dueAt: "2026-05-06T15:00:00.000Z",
          completedAt: null,
        })
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.statusCode).toEqual(201);
    expect(resp.body.workOrder).toEqual({
      id: expect.any(Number),
      siteId: testSiteIds.northwindLab,
      siteLabel: "Northwind Lab",
      accountHandle: "northwind-health",
      title: "Generator monthly check",
      description: "Run generator under load for 15 minutes.",
      status: "open",
      priority: "normal",
      openedBy: "tech1",
      assignedTo: "tech2",
      dueAt: expect.any(String),
      completedAt: null,
      createdAt: expect.any(String),
    });
  });
});

describe("GET /work-orders", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .get("/work-orders")
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.statusCode).toEqual(200);
    expect(resp.body.workOrders).toHaveLength(3);
  });
});

describe("GET /work-orders/:id", function () {
  test("works for logged in user", async function () {
    const resp = await request(app)
        .get(`/work-orders/${testWorkOrderIds.boiler}`)
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.body).toEqual({
      workOrder: {
        id: testWorkOrderIds.boiler,
        siteId: testSiteIds.acmeWest,
        siteLabel: "Acme West Plant",
        accountHandle: "acme-facilities",
        title: "Boiler pressure issue",
        description: "Pressure is dropping below target range.",
        status: "open",
        priority: "urgent",
        openedBy: "manager1",
        assignedTo: "tech1",
        dueAt: expect.any(String),
        completedAt: null,
        createdAt: expect.any(String),
      },
    });
  });
});

describe("PATCH /work-orders/:id", function () {
  test("works for logged in user in the current codebase", async function () {
    const resp = await request(app)
        .patch(`/work-orders/${testWorkOrderIds.dock}`)
        .send({
          priority: "high",
          assignedTo: "tech1",
        })
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.body).toEqual({
      workOrder: {
        id: testWorkOrderIds.dock,
        siteId: testSiteIds.acmeDock,
        siteLabel: "Acme North Dock",
        accountHandle: "acme-facilities",
        title: "Loading dock door alignment",
        description: "North dock door is sticking halfway closed.",
        status: "scheduled",
        priority: "high",
        openedBy: "dispatcher1",
        assignedTo: "tech1",
        dueAt: expect.any(String),
        completedAt: null,
        createdAt: expect.any(String),
      },
    });
  });

  test("bad request on disallowed keys", async function () {
    const resp = await request(app)
        .patch(`/work-orders/${testWorkOrderIds.dock}`)
        .send({
          siteId: testSiteIds.northwindClinic,
        })
        .set("authorization", `Bearer ${dispatcherToken}`);

    expect(resp.statusCode).toEqual(400);
  });
});

describe("DELETE /work-orders/:id", function () {
  test("works for logged in user in the current codebase", async function () {
    const resp = await request(app)
        .delete(`/work-orders/${testWorkOrderIds.light}`)
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.body).toEqual({ deleted: testWorkOrderIds.light });
  });
});
