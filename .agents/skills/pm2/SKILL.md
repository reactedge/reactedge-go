---
name: pm2
description: Configure or troubleshoot Next.js production startup in nextjs-frontend/ecosystem.config.cjs.
---

# PM2

[ecosystem.config.cjs](../../../nextjs-frontend/ecosystem.config.cjs) exports
one CommonJS app. PM2 starts or restarts it with `pnpm start` after the build.
Keep the same process name across releases.

```js
module.exports = {
  apps: [{
    name,
    cwd: __dirname,
    script: "pnpm",
    interpreter: "none",
    args: "start",
    env: { NODE_ENV: "production", APP_NAME: name, PORT: port },
  }],
};
```

Keep exactly these three `env` keys. Fix `NODE_ENV` to `"production"`.
Use `parseEnv` to read the adjacent `.env`. Trim both required values
and fail on missing or invalid input. Never fall back to inherited values.

- `APP_NAME` must match `^[A-Za-z0-9][A-Za-z0-9._-]*$`. Reject `all` and digits-only names.
- `PORT` must be a decimal string from 1 to 65535 without leading zeroes.

Validate from `nextjs-frontend/` with `node ecosystem.config.cjs`.
