import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

test("codz --help prints usage and links", () => {
  const out = execFileSync(process.execPath, ["bin/codz.js", "--help"], { encoding: "utf8" });
  assert.match(out, /codz sandbox/);
  assert.match(out, /https:\/\/codz\.com\/cli/);
});

test("codz version prints semver", () => {
  const out = execFileSync(process.execPath, ["bin/codz.js", "version"], { encoding: "utf8" }).trim();
  assert.equal(out, "0.1.0");
});
