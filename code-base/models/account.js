"use strict";

const db = require("../db");
const { BadRequestError, NotFoundError } = require("../expressError");
const { sqlForPartialUpdate } = require("../helpers/sql");

/** Related functions for service accounts. */

class Account {
  /** Create an account from data and return the new account.
   *
   * data should be { handle, name, industry, city, serviceTier, isActive }
   *
   * Returns { handle, name, industry, city, serviceTier, isActive }
   *
   * Throws BadRequestError if the account already exists.
   */

  static async create({ handle, name, industry, city, serviceTier, isActive = true }) {
    const duplicateCheck = await db.query(
          `SELECT handle
           FROM accounts
           WHERE handle = $1`,
        [handle],
    );

    if (duplicateCheck.rows[0]) {
      throw new BadRequestError(`Duplicate account: ${handle}`);
    }

    const result = await db.query(
          `INSERT INTO accounts
             (handle, name, industry, city, service_tier, is_active)
           VALUES ($1, $2, $3, $4, $5, $6)
           RETURNING handle,
                     name,
                     industry,
                     city,
                     service_tier AS "serviceTier",
                     is_active AS "isActive"`,
        [handle, name, industry, city, serviceTier, isActive],
    );

    return result.rows[0];
  }

  /** Find all accounts.
   *
   * Returns [{ handle, name, industry, city, serviceTier, isActive }, ...]
   */

  static async findAll() {
    const result = await db.query(
          `SELECT handle,
                  name,
                  industry,
                  city,
                  service_tier AS "serviceTier",
                  is_active AS "isActive"
           FROM accounts
           ORDER BY name`,
    );

    return result.rows;
  }

  /** Given an account handle, return account data.
   *
   * Returns { handle, name, industry, city, serviceTier, isActive }
   *
   * Throws NotFoundError if not found.
   */

  static async get(handle) {
    const result = await db.query(
          `SELECT handle,
                  name,
                  industry,
                  city,
                  service_tier AS "serviceTier",
                  is_active AS "isActive"
           FROM accounts
           WHERE handle = $1`,
        [handle],
    );

    const account = result.rows[0];
    if (!account) throw new NotFoundError(`No account: ${handle}`);

    return account;
  }

  /** Update account data with `data`.
   *
   * Data can include: { name, industry, city, serviceTier, isActive }
   *
   * Returns { handle, name, industry, city, serviceTier, isActive }
   *
   * Throws NotFoundError if not found.
   */

  static async update(handle, data) {
    const { setCols, values } = sqlForPartialUpdate(data, {
      serviceTier: "service_tier",
      isActive: "is_active",
    });
    const handleVarIdx = "$" + (values.length + 1);

    const querySql = `UPDATE accounts
                      SET ${setCols}
                      WHERE handle = ${handleVarIdx}
                      RETURNING handle,
                                name,
                                industry,
                                city,
                                service_tier AS "serviceTier",
                                is_active AS "isActive"`;

    const result = await db.query(querySql, [...values, handle]);
    const account = result.rows[0];

    if (!account) throw new NotFoundError(`No account: ${handle}`);
    return account;
  }

  /** Delete an account from the database.
   *
   * Throws NotFoundError if not found.
   */

  static async remove(handle) {
    const result = await db.query(
          `DELETE
           FROM accounts
           WHERE handle = $1
           RETURNING handle`,
        [handle],
    );

    if (!result.rows[0]) throw new NotFoundError(`No account: ${handle}`);
  }
}

module.exports = Account;
