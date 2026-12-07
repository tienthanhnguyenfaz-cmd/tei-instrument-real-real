// =========================================================
// MAIN.JS - APPLICATION ENTRY POINT ON DOMContentLoaded
// Initializes shared components and active page modules
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  // 1. Initialize shared components across all pages
  seedDefaultUser();
  updateCartBadge();
  updateAuthNavbar();
  initMobileMenu();
  initPasswordToggles();
  initRealtimeClearErrors();

  // 2. Initialize page-specific logic if loaded on the current page
  if (typeof initHomePage === "function") initHomePage();
  if (typeof initShopPage === "function") initShopPage();
  if (typeof initDetailPage === "function") initDetailPage();
  if (typeof initRegisterPage === "function") initRegisterPage();
  if (typeof initLoginPage === "function") initLoginPage();
  if (typeof initProfilePage === "function") initProfilePage();
  if (typeof initCartPage === "function") initCartPage();
  if (typeof initContactPage === "function") initContactPage();
});
