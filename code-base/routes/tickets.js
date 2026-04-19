"use strict";

/**
 * Deprecated compatibility routes for one older internal dispatch client.
 *
 * New development should use /work-orders.
 */

const express = require("express");

const WorkOrder = require("../models/workOrder");
const { ensureLoggedIn } = require("../middleware/auth");

const router = new express.Router();

function markDeprecated(res) {
  res.set("Deprecation", "true");
  res.set("Sunset", "Wed, 31 Mar 2027 00:00:00 GMT");
  res.set("Link", '</work-orders>; rel="successor-version"');
}

/** GET / => { tickets }
 *
 * Deprecated compatibility alias for GET /work-orders.
 *
 * Authorization required: login
 */

router.get("/", ensureLoggedIn, async function (req, res, next) {
  try {
    const workOrders = await WorkOrder.findAll(req.query);
    markDeprecated(res);
    return res.json({ tickets: workOrders });
  } catch (err) {
    return next(err);
  }
});

/** GET /[id] => { ticket }
 *
 * Deprecated compatibility alias for GET /work-orders/:id.
 *
 * Authorization required: login
 */

router.get("/:id", ensureLoggedIn, async function (req, res, next) {
  try {
    const workOrder = await WorkOrder.get(req.params.id);
    markDeprecated(res);
    return res.json({ ticket: workOrder });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
