/* eslint-disable @typescript-eslint/no-require-imports -- PM2 loads this file as CommonJS. */
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { parseEnv } = require("node:util");
/* eslint-enable @typescript-eslint/no-require-imports */

// Read the file independently of the SSH shell and PM2's previous environment.
const config = parseEnv(readFileSync(join(__dirname, ".env"), "utf8"));
const name = config.APP_NAME?.trim();
const port = config.PORT?.trim();

if (!name || !/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(name) || /^\d+$/.test(name) || name === "all") {
  throw new Error(".env requires a valid APP_NAME for a single named PM2 process");
}
if (!port || !/^[1-9]\d{0,4}$/.test(port) || Number(port) > 65535) {
  throw new Error(".env requires PORT to be an integer from 1 to 65535");
}

module.exports = {
  apps: [
    {
      name,
      cwd: __dirname,
      script: "pnpm",
      interpreter: "none",
      args: "start",
      env: {
        NODE_ENV: "production",
        APP_NAME: name,
        PORT: port,
      },
    },
  ],
};
