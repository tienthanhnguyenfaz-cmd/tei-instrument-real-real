// =========================================================
// LOGIN.JS - USER LOGIN VALIDATION & AUTH GUARD (login.html)
// =========================================================

function initLoginPage() {
  const form = document.getElementById("login-form");
  if (!form) return;

  const currentUser = getCurrentUser();
  if (currentUser) {
    renderAlreadyLoggedInCard(form.closest(".auth-card"), currentUser);
    return;
  }

  const alertBox = document.getElementById("login-alert");
  const urlParams = new URLSearchParams(window.location.search);
  const fromCart = urlParams.get("reason") === "cart";

  if (fromCart) {
    alertBox.className = "alert-box error";
    alertBox.textContent = "Please log in (or register an account) to access your shopping cart!";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alertBox.className = "alert-box";
    alertBox.textContent = "";

    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const password = document.getElementById("login-password").value;

    let isValid = true;

    if (email === "") {
      setFieldError("login-email", "err-login-email", "Please enter your email address.");
      isValid = false;
    } else if (!EMAIL_REGEX.test(email)) {
      setFieldError("login-email", "err-login-email", "Invalid email format.");
      isValid = false;
    } else {
      setFieldError("login-email", "err-login-email", "");
    }

    if (password === "") {
      setFieldError("login-password", "err-login-password", "Please enter your password.");
      isValid = false;
    } else if (password.length < 6) {
      setFieldError("login-password", "err-login-password", "Password must be at least 6 characters.");
      isValid = false;
    } else {
      setFieldError("login-password", "err-login-password", "");
    }

    if (!isValid) return;

    const users = getUsers();
    const foundUser = users.find(
      (u) => u.email.toLowerCase() === email && u.password === password
    );

    if (!foundUser) {
      alertBox.className = "alert-box error";
      alertBox.textContent = "Incorrect email or password. Please try again!";
      return;
    }

    setCurrentUser(foundUser, true);
    alertBox.className = "alert-box success";
    alertBox.textContent = fromCart
      ? "Login successful! Redirecting to your Cart..."
      : "Login successful! Redirecting to your Profile...";
    showToast("Welcome back, " + foundUser.name + "!");

    setTimeout(() => {
      window.location.href = fromCart ? "cart.html" : "profile.html";
    }, 900);
  });
}
