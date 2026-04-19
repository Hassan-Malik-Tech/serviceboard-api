"use strict";

const { BadRequestError } = require("../expressError");
const { sqlForPartialUpdate } = require("./sql");

describe("sqlForPartialUpdate", function () {
  test("maps js-style fields to sql column names", function () {
    const result = sqlForPartialUpdate(
        {
          firstName: "Ada",
          lastName: "Lovelace",
        },
        {
          firstName: "first_name",
          lastName: "last_name",
        },
    );

    expect(result).toEqual({
      setCols: "\"first_name\"=$1, \"last_name\"=$2",
      values: ["Ada", "Lovelace"],
    });
  });

  test("leaves unmapped keys unchanged", function () {
    const result = sqlForPartialUpdate(
        {
          city: "Toronto",
          isActive: false,
        },
        {
          firstName: "first_name",
        },
    );

    expect(result).toEqual({
      setCols: "\"city\"=$1, \"isActive\"=$2",
      values: ["Toronto", false],
    });
  });

  test("throws BadRequestError for empty input", function () {
    expect(function () {
      sqlForPartialUpdate({}, {});
    }).toThrow(BadRequestError);

    expect(function () {
      sqlForPartialUpdate({}, {});
    }).toThrow("No data");
  });
});
