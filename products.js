/* Kavorix product catalog.
 * This single test item is intentionally available only on the preview-products branch.
 * Its authoritative price is independently enforced by the server API.
 */
(function () {
  "use strict";
  const isPreview = window.KAVORIX_IS_PREVIEW === true;
  window.KAVORIX_PRODUCTS = isPreview ? [{
    id: "kavorix-test-product",
    name: "Kavorix Test Product",
    category: "Test Products",
    price: 1,
    currency: "EUR",
    image: "",
    description: "Test item for Stripe Checkout. No real product will be shipped.",
    aboutThisItem: ["Test item for verifying the Kavorix checkout flow."],
    stockStatus: "Available for checkout testing",
    shippingInfo: "Free test shipping within Sweden.",
    notForSale: false,
    testOnly: true
  }] : [];
})();
