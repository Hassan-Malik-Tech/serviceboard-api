"use strict";

/** Express app for ServiceBoard. */

const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const morgan = require("morgan");

const { NotFoundError } = require("./expressError");
const { authenticateJWT } = require("./middleware/auth");

const authRoutes = require("./routes/auth");
const accountRoutes = require("./routes/accounts");
const siteRoutes = require("./routes/sites");
const ticketsRoutes = require("./routes/tickets");
const userRoutes = require("./routes/users");
const workOrderRoutes = require("./routes/workOrders");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(morgan("tiny"));
app.use(authenticateJWT);

app.use("/auth", authRoutes);
app.use("/accounts", accountRoutes);
app.use("/sites", siteRoutes);
app.use("/tickets", ticketsRoutes);
app.use("/users", userRoutes);
app.use("/work-orders", workOrderRoutes);

app.get("/health", function (req, res, next) {
  return res.json({ ok: true });
});

app.get("/ready", async function (req, res, next) {
  try {
    await require("./db").query("SELECT 1");
    return res.json({ ok: true, checks: { db: "up" } });
  } catch (err) {
    return next(err);
  }
});

app.use(function (req, res, next) {
  return next(new NotFoundError());
});

app.use(function (err, req, res, next) {
  if (process.env.NODE_ENV !== "test") console.error(err.stack);
  const status = err.status || 500;
  const message = err.message;

  return res.status(status).json({
    error: { message, status },
  });
});

module.exports = app;
