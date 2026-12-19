
const test = require("node:test");
const assert = require("node:assert/strict");

const predict = require("./classifier");

test("predict should return the correct response structure", () => {
  const result = predict("hello how are you");

  assert.equal(typeof result.result, "string");
  assert.equal(typeof result.riskScore, "number");
  assert.ok(["Phishing", "Legitimate", "Suspicious"].includes(result.result));
  assert.ok(result.riskScore >= 0 && result.riskScore <= 100);
});

test("detects a typical phishing message", () => {
  const result = predict(
    "your account has been suspended verify now"
  );

  assert.equal(result.result, "Phishing");
});

test("recognizes a typical legitimate message", () => {
  const result = predict(
    "please find the attached project report"
  );

  assert.equal(result.result, "Legitimate");
});

test("returns Suspicious for empty input", () => {
  assert.deepEqual(predict(""), {
    result: "Suspicious",
    riskScore: 50
  });
});

test("returns Suspicious for whitespace input", () => {
  assert.equal(predict("   ").result, "Suspicious");
});

test("returns Suspicious for unsupported vocabulary", () => {
  assert.deepEqual(predict("qwerty zxcvbn asdfgh"), {
    result: "Suspicious",
    riskScore: 50
  });
});

test("handles non-string input safely", () => {
  assert.equal(predict(null).result, "Suspicious");
  assert.equal(predict(undefined).result, "Suspicious");
  assert.equal(predict(123).result, "Suspicious");
});

test("handles uppercase input", () => {
  const result = predict(
    "YOUR ACCOUNT HAS BEEN SUSPENDED VERIFY NOW"
  );

  assert.equal(result.result, "Phishing");
});

test("keeps the score within 0 and 100", () => {
  const result = predict(
    "urgent verify your account immediately claim your prize"
  );

  assert.ok(result.riskScore >= 0);
  assert.ok(result.riskScore <= 100);
});
