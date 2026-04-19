"use strict";

const { Client } = require("pg");
const { getDatabaseUri } = require("./config");

const connectionString = getDatabaseUri();
const localSocketMatch =
  connectionString && connectionString.match(/^postgresql:\/\/\/([a-zA-Z0-9_]+)$/);

const dbConfig = localSocketMatch
  ? {
      database: localSocketMatch[1],
      host: "/var/run/postgresql",
    }
  : connectionString
    ? { connectionString }
    : {
        database: process.env.NODE_ENV === "test" ? "serviceboard_test" : "serviceboard",
        host: "/var/run/postgresql",
      };

const db = new Client(dbConfig);

db.connect();

module.exports = db;
