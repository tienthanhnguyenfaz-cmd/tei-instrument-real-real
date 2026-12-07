// =========================================================
// AUTH.JS - USER ACCOUNT & SESSION MANAGEMENT (LOCALSTORAGE)
// Includes: seedDefaultUser, getUsers/saveUsers, getCurrentUser,
//           mergeGuestCartToUser, setCurrentUser, updateAuthNavbar,
//           renderAlreadyLoggedInCard
// =========================================================

function seedDefaultUser() {
  const users = getUsers();
  if (users.length === 0) {
    users.push({
      id: 1,
      name: "Nguyen Tien Thanh",
      email: "demo@teisinstrument.vn",
      phone: "0987654321",
      address: "Cau Giay, Hanoi",
      password: "123456",
      createdAt: "01/11/2026"
    });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
}

function getUsers() {
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function getCurrentUser() {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  return data ? JSON.parse(data) : null;
}

// Merge guest cart into account cart if any guest items exist
function mergeGuestCartToUser(email) {
  const guestKey = `${CART_KEY}_guest`;
  const userKey = `${CART_KEY}_${email.toLowerCase()}`;
  const guestCart = JSON.parse(localStorage.getItem(guestKey) || "[]");
  if (guestCart.length === 0) return;

  const userCart = JSON.parse(localStorage.getItem(userKey) || "[]");
  guestCart.forEach((gItem) => {
    const existing = userCart.find((uItem) => uItem.id === gItem.id);
    if (existing) {
      existing.qty += gItem.qty;
    } else {
      userCart.push({ id: gItem.id, qty: gItem.qty });
    }
  });

  localStorage.setItem(userKey, JSON.stringify(userCart));
  localStorage.removeItem(guestKey);
}

function setCurrentUser(user, shouldMergeGuestCart = false) {
  if (user) {
    if (shouldMergeGuestCart) {
      mergeGuestCartToUser(user.email);
    }
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(CURRENT_USER_KEY);
  }
  updateAuthNavbar();
  updateCartBadge();
}

function updateAuthNavbar() {
  const authBtn = document.getElementById("nav-auth-btn");
  if (!authBtn) return;
  const user = getCurrentUser();
  if (user) {
    const shortName = escapeHTML(user.name.trim().split(" ").slice(-1)[0]);
    authBtn.href = "profile.html";
    authBtn.innerHTML = `<i class="fa-solid fa-user-check" style="color: var(--success);"></i><span class="hide-sm">${shortName}</span>`;
  } else {
    authBtn.href = "login.html";
    authBtn.innerHTML = `<i class="fa-solid fa-user"></i><span class="hide-sm">Login</span>`;
  }
}

// Show guard card if an authenticated user visits Login or Register
function renderAlreadyLoggedInCard(authCard, user) {
  authCard.innerHTML = `
    <div class="auth-header" style="margin-bottom: 18px;">
      <i class="fa-solid fa-circle-check" style="color: var(--success);"></i>
      <h1>You Are Already Logged In</h1>
      <p>Currently signed in as <strong>${escapeHTML(user.name)}</strong> (${escapeHTML(
    user.email
  )}).</p>
    </div>
    <div style="display: flex; flex-direction: column; gap: 10px;">
      <a href="profile.html" class="btn btn-primary" style="width: 100%;">
        <i class="fa-solid fa-user"></i> Go to My Profile
      </a>
      <button id="btn-switch-account" class="btn btn-outline" style="width: 100%;">
        <i class="fa-solid fa-right-from-bracket"></i> Logout to Switch Account
      </button>
    </div>
  `;
  document.getElementById("btn-switch-account").addEventListener("click", () => {
    setCurrentUser(null);
    window.location.reload();
  });
}
