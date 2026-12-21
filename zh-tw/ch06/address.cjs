const assert = require('node:assert/strict');

function canChangeAddress(order) {
  return !order.shipped;
}

assert.equal(canChangeAddress({ shipped: false }), true);
assert.equal(canChangeAddress({ shipped: true }), false);
