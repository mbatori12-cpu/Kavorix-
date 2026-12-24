/* Kavorix product catalog.
 *
 * Real product records belong in KAVORIX_PRODUCTS below.
 * Do not add estimated prices, stock, ratings, reviews, specifications or image URLs.
 *
 * Storefront fields used by index.html:
 *   id           Stable unique product ID (string)
 *   name         Exact product name/title (string)
 *   price        Customer selling price in EUR (number)
 *   image        Direct image URL (string)
 *   description  Verified short description (string)
 *   category     Existing storefront category (string)
 *   rating       Verified rating, or null until genuine reviews exist
 *   reviewCount  Verified review count, or 0 until genuine reviews exist
 *
 * Supplier/operations information to collect separately for each item:
 *   supplier, supplierProductUrl, supplierSku, purchaseCost,
 *   shippingCost, shippingCountries, dispatchTime, deliveryEstimate,
 *   stockStatus, variants, verifiedSpecifications, complianceDocuments,
 *   returnsWarranty, packageDimensions, packageWeight.
 *
 * Keep supplier costs and operational notes out of customer-facing fields.
 */
(function () {
  "use strict";
  window.KAVORIX_PRODUCTS = [];
})();
