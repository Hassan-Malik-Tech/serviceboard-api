"use strict";

const db = require("./db");
const Account = require("./models/account");
const User = require("./models/user");
const { createToken } = require("./helpers/tokens");

const testSiteIds = {};
const testWorkOrderIds = {};

async function commonBeforeAll() {
  await db.query(
      `TRUNCATE TABLE
         work_order_events,
         work_order_notes,
         work_orders,
         sites,
         users,
         accounts
       RESTART IDENTITY CASCADE`,
  );

  await Account.create({
    handle: "acme-facilities",
    name: "Acme Facilities",
    industry: "manufacturing",
    city: "Toronto",
    serviceTier: "enterprise",
    isActive: true,
  });
  await Account.create({
    handle: "northwind-health",
    name: "Northwind Health",
    industry: "healthcare",
    city: "Ottawa",
    serviceTier: "priority",
    isActive: true,
  });
  await Account.create({
    handle: "summit-retail",
    name: "Summit Retail",
    industry: "retail",
    city: "Hamilton",
      serviceTier: "basic",
      isActive: false,
  });

  const sitesRes = await db.query(
      `INSERT INTO sites (account_handle, label, city, state, timezone, is_active)
       VALUES ('acme-facilities', 'Acme West Plant', 'Toronto', 'ON', 'America/Toronto', true),
              ('acme-facilities', 'Acme North Dock', 'Mississauga', 'ON', 'America/Toronto', true),
              ('northwind-health', 'Northwind Clinic', 'Ottawa', 'ON', 'America/Toronto', true),
              ('northwind-health', 'Northwind Lab', 'Kanata', 'ON', 'America/Toronto', true)
       RETURNING id, label`,
  );
  testSiteIds.acmeWest = sitesRes.rows.find(r => r.label === "Acme West Plant").id;
  testSiteIds.acmeDock = sitesRes.rows.find(r => r.label === "Acme North Dock").id;
  testSiteIds.northwindClinic = sitesRes.rows.find(r => r.label === "Northwind Clinic").id;
  testSiteIds.northwindLab = sitesRes.rows.find(r => r.label === "Northwind Lab").id;

  await User.register({
    username: "admin1",
    password: "password1",
    firstName: "Admin",
    lastName: "One",
    email: "admin1@test.com",
    role: "admin",
    isActive: true,
  });
  await User.register({
    username: "manager1",
    password: "password1",
    firstName: "Manager",
    lastName: "One",
    email: "manager1@test.com",
    role: "manager",
    isActive: true,
  });
  await User.register({
    username: "dispatcher1",
    password: "password1",
    firstName: "Dispatch",
    lastName: "One",
    email: "dispatcher1@test.com",
    role: "dispatcher",
    isActive: true,
  });
  await User.register({
    username: "tech1",
    password: "password1",
    firstName: "Tech",
    lastName: "One",
    email: "tech1@test.com",
    role: "technician",
    isActive: true,
  });
  await User.register({
    username: "tech2",
    password: "password2",
    firstName: "Tech",
    lastName: "Two",
    email: "tech2@test.com",
    role: "technician",
    isActive: true,
  });
  await User.register({
    username: "inactive1",
    password: "password1",
    firstName: "Inactive",
    lastName: "Tech",
    email: "inactive1@test.com",
    role: "technician",
    isActive: false,
  });

  const workOrdersRes = await db.query(
      `INSERT INTO work_orders
         (site_id, title, description, status, priority, opened_by, assigned_to, due_at, completed_at)
       VALUES
         ($1, 'Boiler pressure issue', 'Pressure is dropping below target range.', 'open', 'urgent', 'manager1', 'tech1', '2026-05-01 14:00:00', NULL),
         ($2, 'Loading dock door alignment', 'North dock door is sticking halfway closed.', 'scheduled', 'normal', 'dispatcher1', 'tech2', '2026-04-25 09:00:00', NULL),
         ($3, 'Exam room light replacement', 'Replace flickering fixture in room 3.', 'completed', 'low', 'manager1', 'tech1', '2026-04-10 11:00:00', '2026-04-09 16:15:00')
       RETURNING id, title`,
      [testSiteIds.acmeWest, testSiteIds.acmeDock, testSiteIds.northwindClinic],
  );

  testWorkOrderIds.boiler = workOrdersRes.rows.find(r => r.title === "Boiler pressure issue").id;
  testWorkOrderIds.dock = workOrdersRes.rows.find(r => r.title === "Loading dock door alignment").id;
  testWorkOrderIds.light = workOrdersRes.rows.find(r => r.title === "Exam room light replacement").id;

  await db.query(
      `INSERT INTO work_order_notes (work_order_id, author_username, body)
       VALUES ($1, 'manager1', 'Vendor called; pressure issue may be tied to valve wear.'),
              ($1, 'tech1', 'Initial inspection complete; ordering replacement part.'),
              ($2, 'dispatcher1', 'Site asked for early-morning arrival window.')`,
      [testWorkOrderIds.boiler, testWorkOrderIds.dock],
  );
}

async function commonBeforeEach() {
  await db.query("BEGIN");
}

async function commonAfterEach() {
  await db.query("ROLLBACK");
}

async function commonAfterAll() {
  await db.end();
}

const adminToken = createToken({ username: "admin1", role: "admin" });
const managerToken = createToken({ username: "manager1", role: "manager" });
const dispatcherToken = createToken({ username: "dispatcher1", role: "dispatcher" });
const techToken = createToken({ username: "tech1", role: "technician" });
const tech2Token = createToken({ username: "tech2", role: "technician" });
const inactiveToken = createToken({ username: "inactive1", role: "technician" });

module.exports = {
  commonBeforeAll,
  commonBeforeEach,
  commonAfterEach,
  commonAfterAll,
  adminToken,
  managerToken,
  dispatcherToken,
  techToken,
  tech2Token,
  inactiveToken,
  testSiteIds,
  testWorkOrderIds,
};
