import assert from "node:assert/strict";
import { englishProduct } from "../src/features/palugada/lib/english.js";
import { fmtCurrency, getCurrency, getWhatsAppConfirmationUrl, getPricingForSelection } from "../src/features/palugada/constants.js";
import { getRouteState, getViewPath } from "../src/features/palugada/lib/seo.js";

assert.deepEqual(getRouteState("/jp/produk/netflix-premium/"), {
  locale: "jp",
  view: "detail",
  activeProductSlug: "netflix-premium",
});
assert.equal(getViewPath("detail", { name: "Netflix Premium" }, "", "jp"), "/jp/produk/netflix-premium/");
assert.equal(getViewPath("home", null, "netflix", "id"), "/id/?q=netflix");
assert.equal(getViewPath("admin", null, "", "jp"), "/admin");

for (const view of ["home", "cart", "track-order", "checkout", "order-success", "reseller-login", "reseller-register", "reseller-dashboard"]) {
  const path = getViewPath(view, null, "", "en");
  assert.equal(path, getViewPath(view, null, "", "id").replace("/id/", "/en/"));
  assert.deepEqual(getRouteState(path), { locale: "en", view });
}
assert.equal(getRouteState("/en").locale, "en");
assert.equal(getRouteState("/english/").locale, "id");
assert.equal(getViewPath("home", null, "pro plan", "en"), "/en/?q=pro%20plan");
assert.equal(getViewPath("admin", null, "", "en"), "/admin");
assert.deepEqual(getRouteState("/en/produk/netflix-premium/"), {
  locale: "en", view: "detail", activeProductSlug: "netflix-premium",
});

const product = {
  id: "p_test",
  price: 20000,
  oldPrice: 30000,
  priceJpy: 450,
  oldPriceJpy: 600,
  pricingPlans: [{
    id: "standard",
    name: "STANDARD",
    options: [{ id: "month", duration: "1 Bulan", price: 25000, priceJpy: 500 }],
  }],
};
const selection = { planId: "standard", optionId: "month" };
const promos = [{ active: true, productId: "p_test", planId: "standard", optionId: "month", promoPrice: 15000, promoPriceJpy: 400, compareAtPriceJpy: 500 }];

assert.equal(getPricingForSelection(product, promos, selection, "id").displayPrice, 15000);
assert.equal(getPricingForSelection(product, promos, selection, "jp").displayPrice, 400);
assert.equal(getPricingForSelection({ price: 20000 }, [], null, "jp").displayPrice, 200);
assert.match(fmtCurrency(400, "JPY"), /400/);
assert.doesNotMatch(fmtCurrency(400, "JPY"), /Rp/);

assert.equal(getCurrency("en"), "IDR");
assert.equal(fmtCurrency(15000, "en"), fmtCurrency(15000, "id"));
const translated = englishProduct(product);
assert.equal(translated.pricingPlans[0].options[0].duration, "1 month");
assert.equal(product.pricingPlans[0].options[0].duration, "1 Bulan");
assert.equal(getPricingForSelection(translated, promos, selection, "en").displayPrice, 15000);
const confirmation = new URL(getWhatsAppConfirmationUrl({
  id: "TEST", locale: "en", currency: "IDR", total: 15000,
  buyer: { name: "Test", wa: "000", method: "DANA" },
  items: [{ name: "Test", qty: 1, plan: "STANDARD", duration: "1 Bulan" }],
})).searchParams.get("text");
assert.match(confirmation, /confirm my payment/);
assert.match(confirmation, /1 month/);
assert.match(confirmation, /Rp/);

console.log("Localized route and currency checks passed.");
