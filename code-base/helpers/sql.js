const { BadRequestError } = require("../expressError");

/**
 * Convert a partial-update object into a SQL SET clause and value list.
 *
 * The helper preserves the order of keys provided in `dataToUpdate` so the
 * placeholders line up with `values`. `jsToSql` lets callers translate JS-style
 * field names, such as `firstName`, into their database column names.
 *
 * Examples:
 *   sqlForPartialUpdate({ firstName: "Ada" }, { firstName: "first_name" })
 *   => { setCols: "\"first_name\"=$1", values: ["Ada"] }
 *
 *   sqlForPartialUpdate({ city: "Toronto", isActive: false }, {})
 *   => { setCols: "\"city\"=$1, \"isActive\"=$2", values: ["Toronto", false] }
 *
 * Throws BadRequestError when called with no fields to update.
 */

function sqlForPartialUpdate(dataToUpdate, jsToSql) {
  const keys = Object.keys(dataToUpdate);
  if (keys.length === 0) throw new BadRequestError("No data");

  const cols = keys.map((colName, idx) =>
      `"${jsToSql[colName] || colName}"=$${idx + 1}`,
  );

  return {
    setCols: cols.join(", "),
    values: Object.values(dataToUpdate),
  };
}

module.exports = { sqlForPartialUpdate };
