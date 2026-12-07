// =========================================================
// CART.JS - ACCOUNT-ISOLATED CART, AUTH GUARD & CHECKOUT
// Includes: getCartKey, getCart, saveCart, updateCartBadge,
//           addToCart, renderOrderCardHtml, initCartPage
// =========================================================

function getCartKey() {
  const user = getCurrentUser();
  return user ? `${CART_KEY}_${user.email.toLowerCase()}` : `${CART_KEY}_guest`;
}

function getCart() {
  if (!getCurrentUser()) return []; // Unauthenticated users always see 0 items
  const data = localStorage.getItem(getCartKey());
  return data ? JSON.parse(data) : [];
}

function saveCart(cart) {
  localStorage.setItem(getCartKey(), JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalQty;
}

function addToCart(productId, qty = 1) {
  // Authentication Guard: redirect guests to Login before adding items
  if (!getCurrentUser()) {
    showToast("Please log in to add items to your cart!");
    setTimeout(() => {
      window.location.href = "login.html?reason=cart";
    }, 800);
    return;
  }

  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: productId, qty: qty });
  }

  saveCart(cart);
  showToast(`Added "${product.name}" to your cart!`);
}

// Shared order card renderer for both cart.html and profile.html
function renderOrderCardHtml(order) {
  const itemsList =
    order.items && order.items.length > 0
      ? `<ul class="order-items-list">${order.items
          .map(
            (it) =>
              `<li>${escapeHTML(it.name)} <strong>x${it.qty}</strong> (${formatPrice(
                it.price * it.qty
              )})</li>`
          )
          .join("")}</ul>`
      : "";

  const addressLine = order.address
    ? `<div class="order-meta"><i class="fa-solid fa-location-dot" style="color: var(--accent-2);"></i> ${escapeHTML(
        order.address
      )}</div>`
    : "";

  return `
    <div class="order-card">
      <div class="order-head">
        <strong>#${escapeHTML(order.code)} &bull; ${escapeHTML(order.name)}</strong>
        <span style="color: var(--success); font-weight: 700;">${formatPrice(order.total)}</span>
      </div>
      ${itemsList}
      ${addressLine}
      <div class="order-meta">Phone: ${escapeHTML(order.phone)} &bull; ${escapeHTML(order.date)}</div>
    </div>
  `;
}

// Cart & Checkout Page (cart.html)
let appliedDiscount = 0;

function initCartPage() {
  const cartList = document.getElementById("cart-list");
  if (!cartList) return;

  // Authentication Guard: redirect guests to login.html
  if (!getCurrentUser()) {
    window.location.href = "login.html?reason=cart";
    return;
  }

  function prefillCustomerInfo() {
    const currentUser = getCurrentUser();
    if (!currentUser) return;
    const nameInput = document.getElementById("cus-name");
    const phoneInput = document.getElementById("cus-phone");
    const addrInput = document.getElementById("cus-address");
    if (nameInput && !nameInput.value) nameInput.value = currentUser.name || "";
    if (phoneInput && !phoneInput.value) phoneInput.value = currentUser.phone || "";
    if (
      addrInput &&
      !addrInput.value &&
      currentUser.address &&
      currentUser.address !== "Not updated yet"
    ) {
      addrInput.value = currentUser.address;
    }
  }

  function renderCart() {
    const cart = getCart();
    const subtotalEl = document.getElementById("subtotal");
    const discountEl = document.getElementById("discount-amount");
    const totalEl = document.getElementById("grand-total");

    if (cart.length === 0) {
      cartList.innerHTML = `
        <div style="text-align: center; padding: 36px 0; color: var(--text-muted);">
          <i class="fa-solid fa-bag-shopping" style="font-size: 2.5rem; margin-bottom: 12px; color: var(--accent);"></i>
          <p style="margin-bottom: 16px;">Your shopping cart is currently empty.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">Explore Instruments Now</a>
        </div>
      `;
      subtotalEl.textContent = "0 VND";
      discountEl.textContent = "0 VND";
      totalEl.textContent = "0 VND";
      return;
    }

    let subtotal = 0;
    cartList.innerHTML = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.id);
        if (!product) return "";
        const lineTotal = product.price * item.qty;
        subtotal += lineTotal;

        return `
          <div class="cart-item">
            <img src="${product.image}" alt="${escapeHTML(product.name)}" onerror="this.src=FALLBACK_IMG">
            <div>
              <a href="detail.html?id=${product.id}" style="font-weight: 600;">${escapeHTML(product.name)}</a>
              <div style="color: var(--accent); font-size: 0.9rem; margin-top: 4px;">${formatPrice(product.price)}</div>
            </div>
            <div class="qty-control">
              <button onclick="changeCartQty(${product.id}, -1)">-</button>
              <span>${item.qty}</span>
              <button onclick="changeCartQty(${product.id}, 1)">+</button>
            </div>
            <div style="text-align: right;">
              <div style="font-weight: 700;">${formatPrice(lineTotal)}</div>
              <button class="remove-btn" onclick="removeCartItem(${product.id})" title="Remove">
                <i class="fa-solid fa-trash"></i>
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    const discountMoney = Math.round(subtotal * appliedDiscount);
    const grandTotal = subtotal - discountMoney;

    subtotalEl.textContent = formatPrice(subtotal);
    discountEl.textContent = discountMoney > 0 ? "-" + formatPrice(discountMoney) : "0 VND";
    totalEl.textContent = formatPrice(grandTotal);
  }

  window.changeCartQty = function (id, delta) {
    const cart = getCart();
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      const idx = cart.findIndex((i) => i.id === id);
      cart.splice(idx, 1);
    }
    saveCart(cart);
    renderCart();
  };

  window.removeCartItem = function (id) {
    const cart = getCart().filter((i) => i.id !== id);
    saveCart(cart);
    renderCart();
    showToast("Item removed from your cart.");
  };

  const couponBtn = document.getElementById("apply-coupon");
  if (couponBtn) {
    couponBtn.addEventListener("click", () => {
      const code = document.getElementById("coupon-input").value.trim().toUpperCase();
      if (code === "TEI10") {
        appliedDiscount = 0.1;
        showToast("Coupon TEI10 applied successfully (10% OFF)!");
      } else {
        appliedDiscount = 0;
        showToast("Invalid coupon code. Hint: try TEI10");
      }
      renderCart();
    });
  }

  const checkoutForm = document.getElementById("checkout-form");
  if (checkoutForm) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cart = getCart();
      if (cart.length === 0) {
        showToast("Your cart is empty. Please add an instrument first!");
        return;
      }

      const name = document.getElementById("cus-name").value.trim();
      const phone = document.getElementById("cus-phone").value.trim();
      const address = document.getElementById("cus-address").value.trim();

      let valid = true;
      setFieldError("cus-name", "err-name", name.length < 2 ? "Please enter a valid full name." : "");
      if (name.length < 2) valid = false;

      setFieldError(
        "cus-phone",
        "err-phone",
        !PHONE_REGEX.test(phone) ? "Phone number must start with 0 and contain 10 digits." : ""
      );
      if (!PHONE_REGEX.test(phone)) valid = false;

      setFieldError(
        "cus-address",
        "err-address",
        address.length < 5 ? "Please enter a detailed shipping address." : ""
      );
      if (address.length < 5) valid = false;

      if (!valid) return;

      // Save full itemized order record with delivery address
      const orderItems = cart
        .map((i) => {
          const p = products.find((x) => x.id === i.id);
          return p ? { id: p.id, name: p.name, price: p.price, qty: i.qty } : null;
        })
        .filter(Boolean);

      const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.qty, 0);
      const finalTotal = subtotal - Math.round(subtotal * appliedDiscount);
      const user = getCurrentUser();

      const orders = JSON.parse(localStorage.getItem(ORDER_KEY) || "[]");
      orders.unshift({
        code: "TEI-" + Date.now().toString().slice(-5),
        name,
        phone,
        address,
        items: orderItems,
        userEmail: user ? user.email : null,
        total: finalTotal,
        date: new Date().toLocaleString("en-GB")
      });
      localStorage.setItem(ORDER_KEY, JSON.stringify(orders));

      // Clear cart, reset form styles, and clear coupon input
      saveCart([]);
      appliedDiscount = 0;
      const couponInput = document.getElementById("coupon-input");
      if (couponInput) couponInput.value = "";
      checkoutForm.reset();
      resetFormStyles(checkoutForm);
      prefillCustomerInfo();

      renderCart();
      renderOrderHistory();
      showToast("Order placed successfully! Thank you for shopping at Tei's Instrument.");
    });
  }

  function renderOrderHistory() {
    const historyBox = document.getElementById("order-history");
    if (!historyBox) return;
    const allOrders = JSON.parse(localStorage.getItem(ORDER_KEY) || "[]");
    const user = getCurrentUser();
    const orders = allOrders.filter((o) =>
      user ? o.userEmail === user.email : !o.userEmail
    );

    if (orders.length === 0) {
      historyBox.innerHTML = `<p style="color: var(--text-muted); font-size: 0.9rem;">No orders placed yet.</p>`;
      return;
    }
    historyBox.innerHTML = orders.slice(0, 5).map(renderOrderCardHtml).join("");
  }

  prefillCustomerInfo();
  renderCart();
  renderOrderHistory();
}
