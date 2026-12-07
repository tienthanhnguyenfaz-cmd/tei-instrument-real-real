// =========================================================
// SHOP.JS - PRODUCT DISPLAY FOR HOME, SHOP & DETAIL PAGES
// Includes: createProductCard, initHomePage, initShopPage, initDetailPage
// =========================================================

function createProductCard(product) {
  return `
    <article class="product-card">
      <a href="detail.html?id=${product.id}" class="product-img-wrap">
        <span class="product-badge">${escapeHTML(product.badge)}</span>
        <img src="${product.image}" alt="${escapeHTML(product.name)}" onerror="this.src=FALLBACK_IMG">
      </a>
      <div class="product-body">
        <span class="product-cat">${escapeHTML(product.category)}</span>
        <a href="detail.html?id=${product.id}" class="product-title">${escapeHTML(product.name)}</a>
        <p class="product-short">${escapeHTML(product.shortDesc)}</p>
        <div class="product-price-row">
          <span class="price-current">${formatPrice(product.price)}</span>
          <span class="price-old">${formatPrice(product.oldPrice)}</span>
        </div>
        <div class="product-actions">
          <a href="detail.html?id=${product.id}" class="btn btn-outline btn-sm">Details</a>
          <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">
            <i class="fa-solid fa-cart-plus"></i> Add
          </button>
        </div>
      </div>
    </article>
  `;
}

// Home Page (index.html)
function initHomePage() {
  const container = document.getElementById("featured-products");
  if (!container) return;
  const featured = products.slice(0, 4);
  container.innerHTML = featured.map(createProductCard).join("");
}

// Shop Page (shop.html)
function initShopPage() {
  const grid = document.getElementById("shop-products");
  if (!grid) return;

  const searchInput = document.getElementById("search-input");
  const sortSelect = document.getElementById("sort-select");
  const catButtons = document.querySelectorAll(".cat-tab");
  const countLabel = document.getElementById("result-count");

  const urlParams = new URLSearchParams(window.location.search);
  let activeCategory = urlParams.get("category") || "All";

  // Match category button with ?category= query parameter
  const hasMatchBtn = Array.from(catButtons).some((b) => b.dataset.category === activeCategory);
  if (!hasMatchBtn) activeCategory = "All";

  catButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === activeCategory);
  });

  function renderShop() {
    const keyword = searchInput.value.trim().toLowerCase();
    const sortType = sortSelect.value;

    // Support comma-separated category groups (e.g., "Guitar,Violin")
    const allowedCategories = activeCategory.split(",").map((c) => c.trim());

    let filtered = products.filter((p) => {
      const matchCat =
        activeCategory === "All" || allowedCategories.includes(p.category);
      const matchKey =
        p.name.toLowerCase().includes(keyword) ||
        p.category.toLowerCase().includes(keyword) ||
        p.shortDesc.toLowerCase().includes(keyword);
      return matchCat && matchKey;
    });

    if (sortType === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortType === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    countLabel.textContent = `Showing ${filtered.length} product${filtered.length === 1 ? "" : "s"}`;

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1/-1; text-align: center; padding: 36px 0;">No matching instruments found.</p>`;
      return;
    }

    grid.innerHTML = filtered.map(createProductCard).join("");
  }

  catButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      catButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderShop();
    });
  });

  searchInput.addEventListener("input", renderShop);
  sortSelect.addEventListener("change", renderShop);
  renderShop();
}

// Product Detail Page (detail.html)
function initDetailPage() {
  const detailBox = document.getElementById("product-detail");
  if (!detailBox) return;

  const urlParams = new URLSearchParams(window.location.search);
  const id = parseInt(urlParams.get("id")) || 1;
  const product = products.find((p) => p.id === id) || products[0];
  let selectedQty = 1;

  const specRows = Object.entries(product.specs)
    .map(
      ([key, value]) =>
        `<tr><td>${escapeHTML(key)}</td><td><strong>${escapeHTML(value)}</strong></td></tr>`
    )
    .join("");

  detailBox.innerHTML = `
    <div class="detail-grid">
      <div class="detail-img-card">
        <img src="${product.image}" alt="${escapeHTML(product.name)}" onerror="this.src=FALLBACK_IMG">
      </div>
      <div class="detail-info">
        <span class="product-cat">${escapeHTML(product.category)} &bull; ${escapeHTML(product.badge)}</span>
        <h1>${escapeHTML(product.name)}</h1>
        <div class="product-price-row">
          <span class="price-current" style="font-size: 1.65rem;">${formatPrice(product.price)}</span>
          <span class="price-old" style="font-size: 1rem;">${formatPrice(product.oldPrice)}</span>
        </div>
        <p class="detail-desc">${escapeHTML(product.description)}</p>

        <table class="specs-table">
          <tbody>${specRows}</tbody>
        </table>

        <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 14px;">
          <div class="qty-control">
            <button id="qty-minus">-</button>
            <span id="qty-value">1</span>
            <button id="qty-plus">+</button>
          </div>
          <button id="btn-add-detail" class="btn btn-primary">
            <i class="fa-solid fa-cart-plus"></i> Add to Cart
          </button>
          <a href="cart.html" id="btn-buy-now" class="btn btn-outline">Buy Now</a>
        </div>
      </div>
    </div>
  `;

  const qtyValue = document.getElementById("qty-value");
  document.getElementById("qty-minus").addEventListener("click", () => {
    if (selectedQty > 1) {
      selectedQty--;
      qtyValue.textContent = selectedQty;
    }
  });
  document.getElementById("qty-plus").addEventListener("click", () => {
    selectedQty++;
    qtyValue.textContent = selectedQty;
  });
  document.getElementById("btn-add-detail").addEventListener("click", () => {
    addToCart(product.id, selectedQty);
  });
  document.getElementById("btn-buy-now").addEventListener("click", () => {
    addToCart(product.id, selectedQty);
  });

  const relatedBox = document.getElementById("related-products");
  if (relatedBox) {
    const related = products.filter((p) => p.id !== product.id).slice(0, 4);
    relatedBox.innerHTML = related.map(createProductCard).join("");
  }
}
