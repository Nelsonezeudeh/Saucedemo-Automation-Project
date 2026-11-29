function checkoutDetails(overrides = {}) {
  return { firstName: 'Alex', lastName: 'Tester', postalCode: 'LN1 1AA', ...overrides };
}
module.exports = { checkoutDetails };