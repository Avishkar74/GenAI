import test from "node:test";
import assert from "node:assert/strict";
import { lookupUniversityInfo } from "../src/data.js";

test("known topic", () => assert.equal(lookupUniversityInfo(" Fees ").information, "The semester fee payment deadline is December 5."));
test("alias", () => assert.equal(lookupUniversityInfo("exams").topic, "examination"));
test("unknown topic", () => assert.equal(lookupUniversityInfo("hostel wifi").found, false));
