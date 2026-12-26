import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

function deployment(t) {
  const dir = mkdtempSync(join(tmpdir(), "deployment-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const file = join(dir, "ecosystem.config.cjs");
  copyFileSync("ecosystem.config.cjs", file);
  return (contents) => {
    if (contents !== undefined) writeFileSync(join(dir, ".env"), contents);
    return spawnSync(process.execPath, ["-p", "JSON.stringify(require(process.argv[1]).apps)", file], {
      encoding: "utf8",
      env: { APP_NAME: "stale", PORT: "3008" },
    });
  };
}

test("initial start and subsequent releases use the adjacent .env despite stale shell values", (t) => {
  const load = deployment(t);
  for (const port of ["3009", "65535"]) {
    const result = load(`APP_NAME="career-frontend"\nPORT=${port} # server port\nSECRET=private`);
    assert.equal(result.status, 0, result.stderr);
    const apps = JSON.parse(result.stdout);
    assert.equal(apps.length, 1);
    assert.equal(apps[0].name, "career-frontend");
    assert.deepEqual(apps[0].env, { NODE_ENV: "production", APP_NAME: "career-frontend", PORT: port });
  }
});

test("incomplete or invalid server configuration fails even with a populated shell", (t) => {
  const load = deployment(t);
  assert.match(load().stderr, /ENOENT.*\.env/);
  for (const name of ["", " ", "two apps", "all", "123", "../app"]) {
    assert.match(load(`APP_NAME="${name}"\nPORT=3009`).stderr, /APP_NAME/);
  }
  for (const port of ["", "0", "-1", "3.5", "3009oops", "65536"]) {
    assert.match(load(`APP_NAME=career\nPORT=${port}`).stderr, /PORT/);
  }
});

test("publish protects server settings and refreshes the single ecosystem app", () => {
  const workflow = readFileSync("../.github/workflows/publish.yml", "utf8");
  assert.match(workflow, /--exclude "\.env\*"/);
  assert.doesNotMatch(workflow, /--delete-excluded/);
  assert.match(workflow, /node ecosystem\.config\.cjs[\s\S]+pnpm run build\s+pm2 startOrRestart ecosystem\.config\.cjs --update-env\s+pm2 save/);
});
