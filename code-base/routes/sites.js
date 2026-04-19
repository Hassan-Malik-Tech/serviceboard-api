"use strict";

const express = require("express");

const Site = require("../models/site");
const { ensureLoggedIn } = require("../middleware/auth");

const router = new express.Router();

/** GET / => { sites }
 *
 * Supports optional narrowing with `accountHandle`.
 *
 * Authorization required: login
 */

router.get("/", ensureLoggedIn, async function (req, res, next) {
  try {
    const sites = await Site.findAll(req.query.accountHandle);
    return res.json({ sites });
  } catch (err) {
    return next(err);
  }
});

/** GET /[id] => { site }
 *
 * Returns site plus basic account information.
 *
 * Authorization required: login
 */

router.get("/:id", ensureLoggedIn, async function (req, res, next) {
  try {
    const site = await Site.get(req.params.id);
    return res.json({ site });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
