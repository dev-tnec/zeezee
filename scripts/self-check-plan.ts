// Self-check for the plan recommendation logic. Run: npm run check:plan
import assert from "node:assert/strict";
import { recommendPlan } from "../src/lib/plans.ts";

assert.equal(recommendPlan(100, 0), "trial");
assert.equal(recommendPlan(1, 0), "trial");
assert.equal(recommendPlan(101, 0), "platinum");
assert.equal(recommendPlan(10000, 0), "platinum");
assert.equal(recommendPlan(100, 1), "platinum");
assert.equal(recommendPlan(5000, 5), "platinum");
assert.equal(recommendPlan(5000, 6), "pro");
assert.equal(recommendPlan(10000, 20), "pro");
assert.equal(recommendPlan(10001, 0), "custom");
assert.equal(recommendPlan(5000, 21), "custom");

console.log("plan recommendation: all checks passed");
