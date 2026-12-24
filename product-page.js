/* Kavorix product page. Load AFTER the main script in index.html. */
(function () {
  "use strict";

  const css = document.createElement("style");
  css.textContent = `
    .pp { display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) 250px; gap:24px; align-items:start; }
    .pp img { display:block; width:100%; height:auto; max-height:420px; object-fit:contain; }
    .pp h2 { margin:0 0 8px; font-size:24px; line-height:1.3; }
    .pp h3 { margin:18px 0 6px; font-size:15px; }
    .pp p, .pp li, .pp td { font-size:14px; line-height:1.6; }
    .pp table { border-collapse:collapse; width:100%; }
    .pp td { border:1px solid var(--line); padding:6px 10px; }
    .pp-crumb { color:var(--muted); font-size:12px; margin-bottom:14px; }
    .pp-buy { border:1px solid var(--line); border-radius:8px; padding:16px; display:grid; gap:10px; }
    .pp-price { font-size:26px; font-weight:800; }
    .pp-buy button { min-height:44px; border-radius:22px; border:1px solid var(--blue); cursor:pointer; font-weight:750; }
    .pp-add { background:var(--blue); color:#fff; }
    .pp-back { background:#fff; color:var(--blue); }
    .pp-buy input { width:70px; min-height:40px; margin-left:8px; }
    @media (max-width:760px) { .pp { grid-template-columns:1fr; } }
    @media (hover:none) { .product-card:hover { transform:none; box-shadow:none; } }
  `;
  document.head.appendChild(css);

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function section(parent, title, value) {
    if (!value || (Array.isArray(value) && !value.length)) return;
    parent.appendChild(el("h3", title));
    if (Array.isArray(value)) {
      const list = el("ul");
      value.forEach(item => list.appendChild(el("li", String(item))));
      parent.appendChild(list);
    } else {
      parent.appendChild(el("p", String(value)));
    }
  }

  window.openDemoProduct = function (source) {
    const card = source.closest(".product-card");
    const product = card && KAVORIX_PRODUCTS.find(item => String(item.id) === card.dataset.productId);
    if (!product) return;
    activeDemoProductCard = card;

    let backdrop = document.getElementById("productDetailBackdrop");
    if (!backdrop) {
      backdrop = el("div", "", "product-detail-backdrop");
      backdrop.id = "productDetailBackdrop";
      document.body.appendChild(backdrop);
    }

    const panel = el("section", "", "product-detail-panel");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", product.name);

    const close = el("button", "×", "product-detail-close");
    close.type = "button";
    close.setAttribute("aria-label", "Close product page");
    close.onclick = closeDemoProduct;

    const crumb = el("div", ["Home", product.category, product.name].filter(Boolean).join(" › "), "pp-crumb");
    const layout = el("div", "", "pp");

    const gallery = el("div");
    if (product.image) {
      const image = el("img");
      image.src = product.image;
      image.alt = product.name;
      gallery.appendChild(image);
    }

    const info = el("div");
    info.appendChild(el("h2", product.name));
    section(info, "About this item", product.aboutThisItem);
    section(info, "Description", product.description);
    const specs = product.specifications;
    if (specs && !Array.isArray(specs) && Object.keys(specs).length) {
      info.appendChild(el("h3", "Specifications"));
      const table = el("table");
      Object.entries(specs).forEach(([label, value]) => {
        const row = table.insertRow();
        row.insertCell().textContent = label;
        row.insertCell().textContent = String(value);
      });
      info.appendChild(table);
    }
    section(info, "What’s in the box", product.packageContents);

    const buy = el("aside", "", "pp-buy");
    const hasPrice = Number.isFinite(Number(product.price));
    if (hasPrice) buy.appendChild(el("div", formatCurrency(Number(product.price)), "pp-price"));
    section(buy, "Availability", product.stockStatus);
    section(buy, "Shipping", product.shippingInfo);
    section(buy, "Returns", product.returnsInfo);

    const notForSale = product.notForSale === true || /not for sale/i.test(product.description || "");
    if (notForSale) {
      buy.appendChild(el("p", "This test product is not for sale.", "not-for-sale"));
    } else {
      const label = el("label", "Quantity");
      const quantity = el("input");
      quantity.type = "number";
      quantity.min = "1";
      quantity.max = "99";
      quantity.value = "1";
      label.appendChild(quantity);
      const add = el("button", "Add to cart", "pp-add");
      add.type = "button";
      add.onclick = () => {
        const button = card.querySelector(".demo-button");
        closeDemoProduct();
        if (button) addDemoCart(button, Math.min(99, parseInt(quantity.value, 10) || 1));
      };
      buy.append(label, add);
    }
    const back = el("button", "Continue shopping", "pp-back");
    back.type = "button";
    back.onclick = closeDemoProduct;
    buy.appendChild(back);

    layout.append(gallery, info, buy);
    panel.append(close, crumb, layout);
    backdrop.replaceChildren(panel);
    backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  // One capture-phase listener handles every tap on a product image or name.
  document.querySelector(".products").addEventListener("click", event => {
    const hit = event.target.closest(".product-visual, .product-info h3");
    if (!hit) return;
    event.preventDefault();
    event.stopPropagation();
    window.openDemoProduct(hit);
  }, true);
})();
