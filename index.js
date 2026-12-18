'use strict';
const { validateAddress } = require('./validator');

function veerswapAddressValidator(options = {}) {
  const chainField = options.chainField || 'chain';
  const addressField = options.addressField || 'address';
  const memoField = options.memoField || 'memo';
  return async (c, next) => {
    const chain = c.req.query(chainField);
    const address = c.req.query(addressField);
    const memo = c.req.query(memoField);
    if (chain && address) {
      const result = validateAddress(chain, address, memo);
      c.set('addressValidation', result);
      if (!result.valid && options.rejectInvalid) {
        return c.json({ error: result.reason || 'Invalid address', validation: result }, 400);
      }
    }
    await next();
  };
}

module.exports = { veerswapAddressValidator, validateAddress };
