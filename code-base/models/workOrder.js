"use strict";

const db = require("../db");
const { BadRequestError, NotFoundError } = require("../expressError");
const { sqlForPartialUpdate } = require("../helpers/sql");

/** Related functions for work orders. */

class WorkOrder {
  /** Create a work order and return the created row.
   *
   * data should be:
   *   { siteId, title, description, status, priority, openedBy, assignedTo, dueAt, completedAt }
   *
   * Returns work-order detail with site/account context.
   */

  static async create({
    siteId,
    title,
    description,
    status = "open",
    priority = "normal",
    openedBy,
    assignedTo = null,
    dueAt = null,
    completedAt = null,
  }) {
    const result = await db.query(
          `INSERT INTO work_orders
             (site_id, title, description, status, priority, opened_by, assigned_to, due_at, completed_at)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
           RETURNING id`,
        [siteId, title, description, status, priority, openedBy, assignedTo, dueAt, completedAt],
    );

    return await WorkOrder.get(result.rows[0].id);
  }

  /** Find all work orders.
   *
   * Can eventually support optional filters:
   * - status
   * - priority
   * - assignedTo
   * - siteId
   * - accountHandle
   * - overdueOnly
   *
   * Returns [{ id, title, status, priority, siteId, siteLabel, accountHandle, assignedTo, dueAt, createdAt }, ...]
   */

  static async findAll() {
    const result = await db.query(
          `SELECT wo.id,
                  wo.title,
                  wo.status,
                  wo.priority,
                  wo.site_id AS "siteId",
                  s.label AS "siteLabel",
                  s.account_handle AS "accountHandle",
                  wo.assigned_to AS "assignedTo",
                  wo.due_at AS "dueAt",
                  wo.created_at AS "createdAt"
           FROM work_orders AS wo
             JOIN sites AS s
               ON wo.site_id = s.id
           ORDER BY wo.created_at DESC, wo.id DESC`,
    );

    return result.rows;
  }

  /** Given a work-order id, return full work-order detail.
   *
   * Returns {
   *   id, siteId, siteLabel, accountHandle, title, description, status, priority,
   *   openedBy, assignedTo, dueAt, completedAt, createdAt
   * }
   *
   * Throws NotFoundError if not found.
   */

  static async get(id) {
    const result = await db.query(
          `SELECT wo.id,
                  wo.site_id AS "siteId",
                  s.label AS "siteLabel",
                  s.account_handle AS "accountHandle",
                  wo.title,
                  wo.description,
                  wo.status,
                  wo.priority,
                  wo.opened_by AS "openedBy",
                  wo.assigned_to AS "assignedTo",
                  wo.due_at AS "dueAt",
                  wo.completed_at AS "completedAt",
                  wo.created_at AS "createdAt"
           FROM work_orders AS wo
             JOIN sites AS s
               ON wo.site_id = s.id
           WHERE wo.id = $1`,
        [id],
    );

    const workOrder = result.rows[0];
    if (!workOrder) throw new NotFoundError(`No work order: ${id}`);

    return workOrder;
  }

  /** Update a work order with `data`.
   *
   * Data can include:
   *   { title, description, status, priority, assignedTo, dueAt, completedAt }
   *
   * Returns the updated work-order detail.
   *
   * Throws BadRequestError if disallowed keys are supplied.
   * Throws NotFoundError if not found.
   */

  static async update(id, data) {
    if ("siteId" in data || "openedBy" in data) {
      throw new BadRequestError("siteId and openedBy cannot be changed");
    }

    const { setCols, values } = sqlForPartialUpdate(data, {
      assignedTo: "assigned_to",
      dueAt: "due_at",
      completedAt: "completed_at",
    });
    const idVarIdx = "$" + (values.length + 1);

    const querySql = `UPDATE work_orders
                      SET ${setCols}
                      WHERE id = ${idVarIdx}
                      RETURNING id`;

    const result = await db.query(querySql, [...values, id]);
    if (!result.rows[0]) throw new NotFoundError(`No work order: ${id}`);

    return await WorkOrder.get(id);
  }

  /** Delete a work order from the database.
   *
   * Throws NotFoundError if not found.
   */

  static async remove(id) {
    const result = await db.query(
          `DELETE
           FROM work_orders
           WHERE id = $1
           RETURNING id`,
        [id],
    );

    if (!result.rows[0]) throw new NotFoundError(`No work order: ${id}`);
  }
}

module.exports = WorkOrder;
