"use strict";

const express = require("express");
const jsonschema = require("jsonschema");

const WorkOrder = require("../models/workOrder");
const { BadRequestError } = require("../expressError");
const { ensureLoggedIn } = require("../middleware/auth");
const workOrderNewSchema = require("../schemas/workOrderNew.json");
const workOrderUpdateSchema = require("../schemas/workOrderUpdate.json");

const router = new express.Router();

/** POST / { workOrder } => { workOrder }
 *
 * workOrder should be:
 *   { siteId, title, description, status, priority, openedBy, assignedTo, dueAt, completedAt }
 *
 * Authorization required: login
 */

router.post("/", ensureLoggedIn, async function (req, res, next) {
  try {
    const validator = jsonschema.validate(req.body, workOrderNewSchema);
    if (!validator.valid) {
      const errs = validator.errors.map(e => e.stack);
      throw new BadRequestError(errs);
    }

    const workOrder = await WorkOrder.create(req.body);
    return res.status(201).json({ workOrder });
  } catch (err) {
    return next(err);
  }
});

/** GET / => { workOrders }
 *
 * Can eventually filter on:
 * - status
 * - priority
 * - assignedTo
 * - siteId
 * - accountHandle
 * - overdueOnly
 *
 * Authorization required: login
 */

router.get("/", ensureLoggedIn, async function (req, res, next) {
  try {
    const workOrders = await WorkOrder.findAll(req.query);
    return res.json({ workOrders });
  } catch (err) {
    return next(err);
  }
});

/** GET /[id] => { workOrder }
 *
 * Returns full work-order detail. Notes and timeline will be added later.
 *
 * Authorization required: login
 */

router.get("/:id", ensureLoggedIn, async function (req, res, next) {
  try {
    const workOrder = await WorkOrder.get(req.params.id);
    return res.json({ workOrder });
  } catch (err) {
    return next(err);
  }
});

/** PATCH /[id] { fields } => { workOrder }
 *
 * fields can include:
 *   { title, description, status, priority, assignedTo, dueAt, completedAt }
 *
 * Authorization required: login
 */

router.patch("/:id", ensureLoggedIn, async function (req, res, next) {
  try {
    const validator = jsonschema.validate(req.body, workOrderUpdateSchema);
    if (!validator.valid) {
      const errs = validator.errors.map(e => e.stack);
      throw new BadRequestError(errs);
    }

    const workOrder = await WorkOrder.update(req.params.id, req.body);
    return res.json({ workOrder });
  } catch (err) {
    return next(err);
  }
});

/** DELETE /[id] => { deleted: id }
 *
 * Authorization required: login
 */

router.delete("/:id", ensureLoggedIn, async function (req, res, next) {
  try {
    await WorkOrder.remove(req.params.id);
    return res.json({ deleted: +req.params.id });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
