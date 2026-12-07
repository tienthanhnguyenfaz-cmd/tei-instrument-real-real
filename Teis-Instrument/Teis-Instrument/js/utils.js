// =========================================================
// UTILS.JS - SHARED CONSTANTS & UTILITY HELPERS
// Includes: LocalStorage keys, Regex, formatPrice, escapeHTML,
//           showToast, form validation helpers, password toggle,
//           and mobile menu toggle
// =========================================================

const CART_KEY = "tei_cart";
const ORDER_KEY = "tei_orders";
const USERS_KEY = "tei_users";
const CURRENT_USER_KEY = "tei_current_user";

// Shared Regular Expressions (Regex) for Form Validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^0\d{9}$/;

function formatPrice(number) {
  return number.toLocaleString("en-US") + " VND";
}

// XSS protection: escape special HTML characters before injecting into DOM
function escapeHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

// Toggle inline error message and input border state
function setFieldError(inputId, errorId, message) {
  const input = inputId ? document.getElementById(inputId) : null;
  const error = document.getElementById(errorId);
  if (!error) return;

  if (message) {
    error.textContent = message;
    error.classList.add("show");
    if (input) {
      input.classList.add("invalid");
      input.classList.remove("valid");
    }
  } else {
    error.classList.remove("show");
    if (input) {
      input.classList.remove("invalid");
      input.classList.add("valid");
    }
  }
}

// Clear .valid / .invalid borders and error messages after form reset
function resetFormStyles(form) {
  if (!form) return;
  form.querySelectorAll(".form-control").forEach((el) => {
    el.classList.remove("valid", "invalid");
  });
  form.querySelectorAll(".error-text").forEach((el) => {
    el.classList.remove("show");
    el.textContent = "";
  });
}

// Real-time UX: clear error state as soon as the user edits an invalid field
function initRealtimeClearErrors() {
  document.querySelectorAll(".form-control").forEach((input) => {
    input.addEventListener("input", () => {
      if (input.classList.contains("invalid")) {
        input.classList.remove("invalid");
        const group = input.closest(".form-group");
        if (group) {
          const err = group.querySelector(".error-text");
          if (err) err.classList.remove("show");
        }
      }
    });
  });

  const termsCheck = document.getElementById("reg-terms");
  if (termsCheck) {
    termsCheck.addEventListener("change", () => {
      const err = document.getElementById("err-reg-terms");
      if (err && termsCheck.checked) err.classList.remove("show");
    });
  }
}

// Toggle password visibility with eye button
function initPasswordToggles() {
  document.querySelectorAll(".toggle-pass").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.target;
      const input = document.getElementById(targetId);
      if (!input) return;
      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      btn.innerHTML = isHidden
        ? '<i class="fa-solid fa-eye-slash"></i>'
        : '<i class="fa-solid fa-eye"></i>';
    });
  });
}

// Toggle mobile hamburger navigation menu
function initMobileMenu() {
  const toggleBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}
