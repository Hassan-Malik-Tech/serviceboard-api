"use strict";

const db = require("../db");
const { NotFoundError } = require("../expressError");

/** Related functions for sites. */

class Site {
  /** Find all sites, optionally narrowed to one account.
   *
   * Returns [{ id, accountHandle, label, city, state, timezone, isActive }, ...]
   */

  static async findAll(accountHandle) {
    let query = `SELECT id,
                        account_handle AS "accountHandle",
                        label,
                        city,
                        state,
                        timezone,
                        is_active AS "isActive"
                 FROM sites`;
    const values = [];

    if (accountHandle) {
      query += ` WHERE account_handle = $1`;
      values.push(accountHandle);
    }

    query += ` ORDER BY label`;

    const result = await db.query(query, values);
    return result.rows;
  }

  /** Given a site id, return site data plus basic account details.
   *
   * Returns { id, accountHandle, accountName, label, city, state, timezone, isActive }
   *
   * Throws NotFoundError if not found.
   */

  static async get(id) {
    const result = await db.query(
          `SELECT s.id,
                  s.account_handle AS "accountHandle",
                  a.name AS "accountName",
                  s.label,
                  s.city,
                  s.state,
                  s.timezone,
                  s.is_active AS "isActive"
           FROM sites AS s
             JOIN accounts AS a
               ON s.account_handle = a.handle
           WHERE s.id = $1`,
        [id],
    );

    const site = result.rows[0];
    if (!site) throw new NotFoundError(`No site: ${id}`);
    return site;
  }
}

module.exports = Site;
