"use strict";

const WorkOrder = require("./workOrder");
const { BadRequestError, NotFoundError } = require("../expressError");
const {
  commonBeforeAll,
  commonBeforeEach,
  commonAfterEach,
  commonAfterAll,
  testSiteIds,
  testWorkOrderIds,
} = require("../_testCommon");

beforeAll(commonBeforeAll);
beforeEach(commonBeforeEach);
afterEach(commonAfterEach);
afterAll(commonAfterAll);

describe("WorkOrder.create", function () {
  test("works", async function () {
    const workOrder = await WorkOrder.create({
      siteId: testSiteIds.northwindLab,
      title: "Generator monthly check",
      description: "Run generator under load for 15 minutes.",
      status: "open",
      priority: "normal",
      openedBy: "dispatcher1",
      assignedTo: "tech2",
      dueAt: "2026-05-06T15:00:00.000Z",
      completedAt: null,
    });

    expect(workOrder).toEqual({
      id: expect.any(Number),
      siteId: testSiteIds.northwindLab,
      siteLabel: "Northwind Lab",
      accountHandle: "northwind-health",
      title: "Generator monthly check",
      description: "Run generator under load for 15 minutes.",
      status: "open",
      priority: "normal",
      openedBy: "dispatcher1",
      assignedTo: "tech2",
      dueAt: expect.any(Date),
      completedAt: null,
      createdAt: expect.any(Date),
    });
  });
});

describe("WorkOrder.findAll", function () {
  test("works", async function () {
    const workOrders = await WorkOrder.findAll();
    expect(workOrders).toEqual([
      {
        id: testWorkOrderIds.light,
        title: "Exam room light replacement",
        status: "completed",
        priority: "low",
        siteId: testSiteIds.northwindClinic,
        siteLabel: "Northwind Clinic",
        accountHandle: "northwind-health",
        assignedTo: "tech1",
        dueAt: expect.any(Date),
        createdAt: expect.any(Date),
      },
      {
        id: testWorkOrderIds.dock,
        title: "Loading dock door alignment",
        status: "scheduled",
        priority: "normal",
        siteId: testSiteIds.acmeDock,
        siteLabel: "Acme North Dock",
        accountHandle: "acme-facilities",
        assignedTo: "tech2",
        dueAt: expect.any(Date),
        createdAt: expect.any(Date),
      },
      {
        id: testWorkOrderIds.boiler,
        title: "Boiler pressure issue",
        status: "open",
        priority: "urgent",
        siteId: testSiteIds.acmeWest,
        siteLabel: "Acme West Plant",
        accountHandle: "acme-facilities",
        assignedTo: "tech1",
        dueAt: expect.any(Date),
        createdAt: expect.any(Date),
      },
    ]);
  });
});

describe("WorkOrder.get", function () {
  test("works", async function () {
    const workOrder = await WorkOrder.get(testWorkOrderIds.boiler);
    expect(workOrder).toEqual({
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
      dueAt: expect.any(Date),
      completedAt: null,
      createdAt: expect.any(Date),
    });
  });

  test("not found", async function () {
    await expect(WorkOrder.get(999999)).rejects.toThrow(NotFoundError);
  });
});

describe("WorkOrder.update", function () {
  test("works", async function () {
    const workOrder = await WorkOrder.update(testWorkOrderIds.dock, {
      priority: "high",
      assignedTo: "tech1",
    });

    expect(workOrder).toEqual({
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
      dueAt: expect.any(Date),
      completedAt: null,
      createdAt: expect.any(Date),
    });
  });

  test("rejects disallowed identity changes", async function () {
    await expect(WorkOrder.update(testWorkOrderIds.dock, {
      siteId: testSiteIds.northwindClinic,
    })).rejects.toThrow(BadRequestError);
  });

  test("not found", async function () {
    await expect(WorkOrder.update(999999, { priority: "low" }))
        .rejects.toThrow(NotFoundError);
  });
});

describe("WorkOrder.remove", function () {
  test("works", async function () {
    await WorkOrder.remove(testWorkOrderIds.light);
    await expect(WorkOrder.get(testWorkOrderIds.light)).rejects.toThrow(NotFoundError);
  });

  test("not found", async function () {
    await expect(WorkOrder.remove(999999)).rejects.toThrow(NotFoundError);
  });
});
