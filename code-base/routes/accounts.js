"use strict";

const express = require("express");
const jsonschema = require("jsonschema");

const Account = require("../models/account");
const { BadRequestError } = require("../expressError");
const { ensureLoggedIn } = require("../middleware/auth");
const accountNewSchema = require("../schemas/accountNew.json");
const accountUpdateSchema = require("../schemas/accountUpdate.json");

const router = new express.Router();

/** POST / { account } => { account }
 *
 * account should be { handle, name, industry, city, serviceTier, isActive }
 *
 * Returns { handle, name, industry, city, serviceTier, isActive }
 *
 * Authorization required: login
 */

router.post("/", ensureLoggedIn, async function (req, res, next) {
  try {
    const validator = jsonschema.validate(req.body, accountNewSchema);
    if (!validator.valid) {
      const errs = validator.errors.map(e => e.stack);
      throw new BadRequestError(errs);
    }

    const account = await Account.create(req.body);
    return res.status(201).json({ account });
  } catch (err) {
    return next(err);
  }
});

/** GET / => { accounts }
 *
 * Can filter on the following optional search filters:
 * - name
 * - city
 * - industry
 * - serviceTier
 * - isActive
 *
 * Authorization required: login
 */

router.get("/", ensureLoggedIn, async function (req, res, next) {
  try {
    const accounts = await Account.findAll();
    return res.json({ accounts });
  } catch (err) {
    return next(err);
  }
});

/** GET /[handle] => { account }
 *
 * Returns { handle, name, industry, city, serviceTier, isActive }
 *
 * Authorization required: login
 */

router.get("/:handle", ensureLoggedIn, async function (req, res, next) {
  try {
    const account = await Account.get(req.params.handle);
    return res.json({ account });
  } catch (err) {
    return next(err);
  }
});

/** PATCH /[handle] { fields } => { account }
 *
 * fields can include { name, industry, city, serviceTier, isActive }
 *
 * Authorization required: login
 */

router.patch("/:handle", ensureLoggedIn, async function (req, res, next) {
  try {
    const validator = jsonschema.validate(req.body, accountUpdateSchema);
    if (!validator.valid) {
      const errs = validator.errors.map(e => e.stack);
      throw new BadRequestError(errs);
    }

    const account = await Account.update(req.params.handle, req.body);
    return res.json({ account });
  } catch (err) {
    return next(err);
  }
});

/** DELETE /[handle] => { deleted: handle }
 *
 * Authorization required: login
 */

router.delete("/:handle", ensureLoggedIn, async function (req, res, next) {
  try {
    await Account.remove(req.params.handle);
    return res.json({ deleted: req.params.handle });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
