(function () {
  "use strict";
  if (!window.KavorixLocale || window.KavorixLocale.language !== "sv") return;
  const translations = {
    "Footer links": "Länkar i sidfoten",
    "Product quantity": "Antal produkter",
    "Read more": "Läs mer",
    "Read less": "Visa mindre"
  };
  function update(root) {
    if (!root) return;
    const elements = [];
    if (root.nodeType === 1) elements.push(root);
    if (root.querySelectorAll) elements.push(...root.querySelectorAll("*"));
    elements.forEach(function (element) {
      const label = element.getAttribute && element.getAttribute("aria-label");
      if (label && translations[label]) element.setAttribute("aria-label", translations[label]);
      if (element.childNodes && element.childNodes.length === 1 && element.firstChild.nodeType === 3) {
        const value = element.firstChild.nodeValue.trim();
        if (translations[value]) element.firstChild.nodeValue = translations[value];
      }
    });
  }
  function formatPrices(root) {
    if (!root || root.nodeType !== 1) return;
    const prices = [];
    if (root.matches && root.matches(".price[data-eur-price]")) prices.push(root);
    if (root.querySelectorAll) prices.push(...root.querySelectorAll(".price[data-eur-price]"));
    prices.forEach(function (element) {
      const amount = Number(element.getAttribute("data-eur-price"));
      if (Number.isFinite(amount)) element.textContent = new Intl.NumberFormat("sv-SE", {style:"currency",currency:"EUR"}).format(amount);
    });
  }
  update(document.body);
  formatPrices(document.body);
  const observer = new MutationObserver(function (records) {
    records.forEach(function (record) {
      record.addedNodes.forEach(function (node) {
        if (node.nodeType === 1) { update(node); formatPrices(node); }
        else if (node.nodeType === 3) {
          const value = node.nodeValue.trim();
          if (translations[value]) node.nodeValue = node.nodeValue.replace(value, translations[value]);
        }
      });
      if (record.type === "characterData") {
        const value = record.target.nodeValue.trim();
        if (translations[value]) record.target.nodeValue = record.target.nodeValue.replace(value, translations[value]);
      }
    });
  });
  observer.observe(document.body, {childList:true,subtree:true,characterData:true});
})();
