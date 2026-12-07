// =========================================================
// PROFILE.JS - USER PROFILE & ORDER HISTORY (profile.html)
// =========================================================

function initProfilePage(showSavedBanner = false) {
  const container = document.getElementById("profile-container");
  if (!container) return;

  const user = getCurrentUser();

  if (!user) {
    container.innerHTML = `
      <div class="panel" style="max-width: 520px; margin: 0 auto; text-align: center; padding: 40px 28px;">
        <i class="fa-solid fa-user-lock" style="font-size: 2.8rem; color: var(--accent); margin-bottom: 14px;"></i>
        <h2>You Are Not Logged In</h2>
        <p style="color: var(--text-muted); margin-bottom: 24px;">
          Please log in or create a new account to view your personal profile and manage your orders.
        </p>
        <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
          <a href="login.html" class="btn btn-primary">Login Now</a>
          <a href="register.html" class="btn btn-outline">Create Account</a>
        </div>
      </div>
    `;
    return;
  }

  const initials = user.name
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(-2)
    .join("")
    .toUpperCase();

  // Filter orders strictly by the logged-in user's email
  const orders = JSON.parse(localStorage.getItem(ORDER_KEY) || "[]");
  const userOrders = orders.filter((o) => o.userEmail === user.email);

  const ordersHtml =
    userOrders.length === 0
      ? `<p style="color: var(--text-muted); font-size: 0.92rem;">You have not placed any orders yet. <a href="shop.html" style="color: var(--accent-2);">Start shopping &rarr;</a></p>`
      : userOrders.map(renderOrderCardHtml).join("");

  container.innerHTML = `
    <div class="profile-layout">
      <div class="panel profile-sidebar">
        <div class="avatar-circle">${escapeHTML(initials)}</div>
        <h2 style="margin-bottom: 2px;">${escapeHTML(user.name)}</h2>
        <span class="profile-role">Tei's Instrument Member</span>
        <div class="profile-meta">
          <div><i class="fa-solid fa-envelope"></i> ${escapeHTML(user.email)}</div>
          <div><i class="fa-solid fa-phone"></i> ${escapeHTML(user.phone)}</div>
          <div><i class="fa-solid fa-location-dot"></i> ${escapeHTML(user.address || "Not updated yet")}</div>
          <div><i class="fa-solid fa-calendar-days"></i> Member since: ${escapeHTML(user.createdAt || "2026")}</div>
        </div>
        <button id="btn-logout" class="btn btn-danger" style="width: 100%;">
          <i class="fa-solid fa-right-from-bracket"></i> Logout
        </button>
      </div>

      <div style="display: flex; flex-direction: column; gap: 24px;">
        <div class="panel">
          <h2>Update Personal Information</h2>
          <div id="profile-alert" class="alert-box ${showSavedBanner ? "success" : ""}">
            ${showSavedBanner ? "Personal information updated successfully!" : ""}
          </div>
          <form id="profile-form" novalidate>
            <div class="form-grid-2">
              <div class="form-group">
                <label for="pf-name">Full Name</label>
                <input type="text" id="pf-name" class="form-control" value="${escapeHTML(user.name)}">
                <div id="err-pf-name" class="error-text"></div>
              </div>
              <div class="form-group">
                <label for="pf-phone">Phone Number</label>
                <input type="tel" id="pf-phone" class="form-control" value="${escapeHTML(user.phone)}">
                <div id="err-pf-phone" class="error-text"></div>
              </div>
            </div>
            <div class="form-group">
              <label for="pf-email">Email (Read-only)</label>
              <input type="email" id="pf-email" class="form-control" value="${escapeHTML(user.email)}" disabled style="opacity: 0.65; cursor: not-allowed;">
            </div>
            <div class="form-group">
              <label for="pf-address">Default Shipping Address</label>
              <input type="text" id="pf-address" class="form-control" value="${escapeHTML(user.address || "")}" placeholder="Enter your delivery address...">
              <div id="err-pf-address" class="error-text"></div>
            </div>
            <button type="submit" class="btn btn-primary">
              <i class="fa-solid fa-floppy-disk"></i> Save Changes
            </button>
          </form>
        </div>

        <div class="panel">
          <h2>My Order History (${userOrders.length})</h2>
          <div>${ordersHtml}</div>
        </div>
      </div>
    </div>
  `;

  initRealtimeClearErrors();

  document.getElementById("btn-logout").addEventListener("click", () => {
    setCurrentUser(null);
    showToast("You have been logged out successfully.");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 700);
  });

  document.getElementById("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const newName = document.getElementById("pf-name").value.trim();
    const newPhone = document.getElementById("pf-phone").value.trim();
    const newAddress = document.getElementById("pf-address").value.trim();

    let valid = true;
    if (newName.length < 2) {
      setFieldError("pf-name", "err-pf-name", "Full name must be at least 2 characters.");
      valid = false;
    } else {
      setFieldError("pf-name", "err-pf-name", "");
    }

    if (!PHONE_REGEX.test(newPhone)) {
      setFieldError("pf-phone", "err-pf-phone", "Phone number must start with 0 and contain 10 digits.");
      valid = false;
    } else {
      setFieldError("pf-phone", "err-pf-phone", "");
    }

    if (newAddress.length < 5) {
      setFieldError("pf-address", "err-pf-address", "Please enter an address of at least 5 characters.");
      valid = false;
    } else {
      setFieldError("pf-address", "err-pf-address", "");
    }

    if (!valid) return;

    const updatedUser = { ...user, name: newName, phone: newPhone, address: newAddress };
    const users = getUsers().map((u) => (u.email === user.email ? updatedUser : u));
    saveUsers(users);
    setCurrentUser(updatedUser);

    showToast("Profile information saved!");
    // Re-render updated profile while preserving the green confirmation banner
    initProfilePage(true);
  });
}
