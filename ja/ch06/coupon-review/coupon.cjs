const assert = require('node:assert/strict');

function remainingUses(salePrice, couponPrice) {
  return couponPrice < salePrice ? 0 : 1;
}

assert.equal(remainingUses(200, 250), 1);
assert.equal(remainingUses(200, 220), 1);
assert.equal(remainingUses(200, 199), 0);
