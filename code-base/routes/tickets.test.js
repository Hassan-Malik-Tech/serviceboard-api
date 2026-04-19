"use strict";

const request = require("supertest");

const app = require("../app");
const {
  commonBeforeAll,
  commonBeforeEach,
  commonAfterEach,
  commonAfterAll,
  techToken,
  testWorkOrderIds,
} = require("../_testCommon");

beforeAll(commonBeforeAll);
beforeEach(commonBeforeEach);
afterEach(commonAfterEach);
afterAll(commonAfterAll);

describe("GET /tickets", function () {
  test("works as a deprecated compatibility alias", async function () {
    const resp = await request(app)
        .get("/tickets")
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.statusCode).toEqual(200);
    expect(resp.headers["deprecation"]).toEqual("true");
    expect(resp.headers["sunset"]).toEqual("Wed, 31 Mar 2027 00:00:00 GMT");
    expect(resp.headers["link"]).toEqual('</work-orders>; rel="successor-version"');
    expect(resp.body.tickets).toHaveLength(3);
  });
});

describe("GET /tickets/:id", function () {
  test("works as a deprecated compatibility alias", async function () {
    const resp = await request(app)
        .get(`/tickets/${testWorkOrderIds.boiler}`)
        .set("authorization", `Bearer ${techToken}`);

    expect(resp.statusCode).toEqual(200);
    expect(resp.headers["deprecation"]).toEqual("true");
    expect(resp.headers["sunset"]).toEqual("Wed, 31 Mar 2027 00:00:00 GMT");
    expect(resp.headers["link"]).toEqual('</work-orders>; rel="successor-version"');
    expect(resp.body.ticket.id).toEqual(testWorkOrderIds.boiler);
  });
});
