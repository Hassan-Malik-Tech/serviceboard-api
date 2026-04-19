"use strict";

require("dotenv").config();

function getRequiredEnvVar(name) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} environment variable is required.`);
  }

  return value;
}

const SECRET_KEY = getRequiredEnvVar("SECRET_KEY");
const PORT = +process.env.PORT || 3002;

function getDatabaseUri() {
  if (process.env.NODE_ENV === "test") {
    return process.env.TEST_DATABASE_URL || null;
  }

  return process.env.DATABASE_URL || null;
}

const BCRYPT_WORK_FACTOR = process.env.NODE_ENV === "test" ? 1 : 12;

module.exports = {
  SECRET_KEY,
  PORT,
  BCRYPT_WORK_FACTOR,
  getDatabaseUri,
};
