"use strict";

const assert = require("node:assert/strict");
const { toestemming } = require("../src/test");

assert.equal(
  toestemming(["ja", "nee", "ja", "ja"]),
  true
);

assert.equal(
  toestemming(["ja", "ja", "ja", "ja"]),
  false
);

console.log("App-toegangstest geslaagd.");
