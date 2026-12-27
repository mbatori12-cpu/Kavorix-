/* Kavorix product page. Load AFTER the main script in index.html. */
(function () {
  "use strict";

  const css = document.createElement("style");
  css.textContent = `
    #productDetailBackdrop { z-index:18; }
    #productDetailBackdrop .product-detail-panel { padding-top:16px; }
    #productDetailBackdrop .product-detail-close { display:none; }
    .pp-buy button:disabled { opacity:.55; cursor:default; }
    .pp-test-badge { display:inline-block; margin:0 0 8px; padding:4px 9px; border-radius:4px; background:#fff1b8; color:#624600; font-size:11px; font-weight:800; text-transform:uppercase; }
    .pp-buy .pp-cart { background:#ffd814; border-color:#e8c200; color:#111; }
    .pp-buy .pp-now { background:#ffa41c; border-color:#e8900c; color:#111; }
    .pp-buy select { min-height:40px; border-radius:8px; padding:0 10px; }
    .pp-thumbs { display:flex; gap:8px; margin-top:10px; justify-content:center; }
    .pp .pp-thumbs img { width:52px; height:52px; border:2px solid var(--blue); border-radius:6px; }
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

  function safeHttpsImageUrl(value) {
    try {
      const url = new URL(String(value));
      return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
    } catch (error) {
      return "";
    }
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
    const imageUrls = [...new Set([product.image, ...(Array.isArray(product.images) ? product.images : [])]
      .map(safeHttpsImageUrl).filter(Boolean))];
    if (imageUrls.length) {
      const image = el("img");
      image.src = imageUrls[0];
      image.alt = product.name;
      gallery.appendChild(image);
      const thumbs = el("div", "", "pp-thumbs");
      imageUrls.forEach(url => {
        const thumb = el("img");
        thumb.src = url;
        thumb.alt = "";
        thumb.onclick = () => { image.src = url; };
        thumbs.appendChild(thumb);
      });
      if (imageUrls.length > 1) gallery.appendChild(thumbs);
    }

    const info = el("div");
    info.appendChild(el("h2", product.name));
    if (product.testOnly) info.appendChild(el("span", "Test", "pp-test-badge"));
    section(info, "About this item", [].concat(product.aboutThisItem || product.description || []));
    if (product.aboutThisItem) section(info, "Description", product.description);
    const specs = Object.assign({ Category: product.category }, product.specifications);
    if (specs.Category) {
      info.appendChild(el("h3", "Product details"));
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
    section(buy, "Delivery to Sweden", product.shippingInfo || "Delivery time and cost not confirmed yet.");
    section(buy, "Availability", product.stockStatus || "Not confirmed yet.");

    const notForSale = product.notForSale === true || /not for sale/i.test(product.description || "");
    const label = el("label", "Quantity: ");
    const quantity = el("select");
    for (let n = 1; n <= 10; n++) quantity.appendChild(el("option", String(n)));
    label.appendChild(quantity);
    const add = el("button", "Add to cart", "pp-cart");
    add.type = "button";
    add.disabled = notForSale;
    add.onclick = () => {
      const button = card.querySelector(".demo-button");
      closeDemoProduct();
      if (button) addDemoCart(button, Number(quantity.value));
    };
    const now = el("button", "Buy now", "pp-now");
    now.type = "button";
    now.disabled = true;
    buy.append(label, add, now);
    buy.appendChild(el("p", notForSale ? "This product is not for sale." : "Checkout is not available yet.", "not-for-sale"));
    section(buy, "Returns", product.returnsInfo);
    const back = el("button", "Continue shopping", "pp-back");
    back.type = "button";
    back.onclick = closeDemoProduct;
    buy.appendChild(back);

    layout.append(gallery, info, buy);
    panel.append(close, crumb, layout);
    backdrop.replaceChildren(panel);
    const header = document.querySelector(".site-header");
    backdrop.style.top = Math.max(0, header.getBoundingClientRect().bottom) + "px";
    backdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  // The store header stays visible; using it leaves the product page.
  document.querySelector(".site-header").addEventListener("click", event => {
    const open = document.getElementById("productDetailBackdrop")?.classList.contains("is-open");
    if (open && event.target.closest("[data-filter-category], .logo, .search button, .all-drawer-trigger")) closeDemoProduct();
  }, true);

  // One capture-phase listener handles every tap on a product image or name.
  document.querySelector(".products").addEventListener("click", event => {
    const hit = event.target.closest(".product-visual, .product-info h3");
    if (!hit) return;
    event.preventDefault();
    event.stopPropagation();
    window.openDemoProduct(hit);
  }, true);
})();

/* Compact type, and keep the store header on screen while a product is open. */
(function () {
  const css = document.createElement("style");
  css.textContent = `
    .pp { gap:18px; }
    .pp h2 { font-size:20px; font-weight:600; }
    .pp h3 { margin:10px 0 2px; font-size:13px; }
    .pp p, .pp li, .pp td, .pp label { font-size:13px; line-height:1.45; }
    .pp p, .pp ul { margin:4px 0; }
    .pp-buy { padding:12px; gap:6px; }
    .pp-price { font-size:22px; font-weight:600; }
    .pp-buy button { min-height:40px; font-size:13px; }
    .pp-crumb { margin-bottom:8px; }
    .site-header.pp-fixed { position:fixed; left:0; right:0; top:0; }
  `;
  document.head.appendChild(css);

  const header = document.querySelector(".site-header");
  const open = window.openDemoProduct;
  const close = window.closeDemoProduct;
  window.openDemoProduct = function (source) {
    open(source);
    const backdrop = document.getElementById("productDetailBackdrop");
    if (!backdrop) return;
    header.classList.add("pp-fixed");
    backdrop.style.top = header.offsetHeight + "px";
  };
  window.closeDemoProduct = function () {
    header.classList.remove("pp-fixed");
    close();
  };
})();

/* "Read more", section dividers and a tighter buy box. */
(function () {
  const css = document.createElement("style");
  css.textContent = `
    .pp > div:nth-child(2) h2 { padding-bottom:10px; border-bottom:1px solid var(--line); }
    .pp > div:nth-child(2) table { margin-top:6px; }
    .pp-clamp { display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; }
    .pp-more { background:none; border:0; padding:6px 0; color:var(--blue); font-size:13px; cursor:pointer; }
    .pp-buy h3 { margin:4px 0 0; font-size:12px; color:var(--muted); font-weight:600; }
    .pp-buy p { margin:0; }
    .pp-buy .pp-back { border:0; min-height:32px; }
    @media (min-width:761px) { .pp { grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) 220px; } }
  `;
  document.head.appendChild(css);

  const open = window.openDemoProduct;
  window.openDemoProduct = function (source) {
    open(source);
    const info = document.querySelector("#productDetailBackdrop .pp > div:nth-child(2)");
    const title = info && [...info.querySelectorAll("h3")].find(h => h.textContent === "Description");
    const text = title && title.nextElementSibling;
    if (!text || text.textContent.length < 160) return;
    text.classList.add("pp-clamp");
    const more = document.createElement("button");
    more.type = "button";
    more.className = "pp-more";
    more.textContent = "Read more";
    more.onclick = () => {
      const closed = text.classList.toggle("pp-clamp");
      more.textContent = closed ? "Read more" : "Read less";
    };
    text.after(more);
  };
})();
