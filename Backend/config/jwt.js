const crypto = require("crypto");

let ephemeralSecret = null;

function getJwtSecret() {
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.trim()) {
    return process.env.JWT_SECRET.trim();
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET environment variable must be set in production");
  }
  if (!ephemeralSecret) {
    ephemeralSecret = crypto.randomBytes(32).toString("hex");
    console.warn("⚠️  JWT_SECRET not set; using ephemeral development secret for this process.");
  }
  return ephemeralSecret;
}

module.exports = { getJwtSecret };
