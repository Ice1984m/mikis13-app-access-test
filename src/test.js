"use strict";

function toestemming(antwoorden) {
  const juist = ["ja", "nee", "ja", "ja"];

  if (!Array.isArray(antwoorden) || antwoorden.length !== juist.length) {
    return false;
  }

  return antwoorden.every(
    (antwoord, index) =>
      String(antwoord).trim().toLowerCase() === juist[index]
  );
}

module.exports = { toestemming };
