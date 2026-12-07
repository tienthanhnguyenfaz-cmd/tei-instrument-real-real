// =========================================================
// REGISTER.JS - ACCOUNT REGISTRATION & 6-RULE VALIDATION
// =========================================================

function initRegisterPage() {
  const form = document.getElementById("register-form");
  if (!form) return;

  const currentUser = getCurrentUser();
  if (currentUser) {
    renderAlreadyLoggedInCard(form.closest(".auth-card"), currentUser);
    return;
  }

  const alertBox = document.getElementById("reg-alert");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alertBox.className = "alert-box";
    alertBox.textContent = "";

    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const phone = document.getElementById("reg-phone").value.trim();
    const password = document.getElementById("reg-password").value;
    const confirmPass = document.getElementById("reg-confirm").value;
    const agreed = document.getElementById("reg-terms").checked;

    let isValid = true;

    // 1. Validate Full Name
    if (name === "") {
      setFieldError("reg-name", "err-reg-name", "Please enter your full name.");
      isValid = false;
    } else if (name.length < 2) {
      setFieldError("reg-name", "err-reg-name", "Full name must be at least 2 characters.");
      isValid = false;
    } else {
      setFieldError("reg-name", "err-reg-name", "");
    }

    // 2. Validate Email format & uniqueness in localStorage
    const users = getUsers();
    const emailExists = users.some((u) => u.email.toLowerCase() === email);
    if (email === "") {
      setFieldError("reg-email", "err-reg-email", "Please enter your email address.");
      isValid = false;
    } else if (!EMAIL_REGEX.test(email)) {
      setFieldError("reg-email", "err-reg-email", "Invalid email format (e.g. name@gmail.com).");
      isValid = false;
    } else if (emailExists) {
      setFieldError("reg-email", "err-reg-email", "This email is already registered. Please use another email.");
      isValid = false;
    } else {
      setFieldError("reg-email", "err-reg-email", "");
    }

    // 3. Validate Phone Number (starts with 0, 10 digits)
    if (phone === "") {
      setFieldError("reg-phone", "err-reg-phone", "Please enter your phone number.");
      isValid = false;
    } else if (!PHONE_REGEX.test(phone)) {
      setFieldError("reg-phone", "err-reg-phone", "Phone number must start with 0 and contain 10 digits.");
      isValid = false;
    } else {
      setFieldError("reg-phone", "err-reg-phone", "");
    }

    // 4. Validate Password (min 6 chars, no spaces)
    if (password === "") {
      setFieldError("reg-password", "err-reg-password", "Please enter a password.");
      isValid = false;
    } else if (password.length < 6) {
      setFieldError("reg-password", "err-reg-password", "Password must be at least 6 characters.");
      isValid = false;
    } else if (/\s/.test(password)) {
      setFieldError("reg-password", "err-reg-password", "Password cannot contain spaces.");
      isValid = false;
    } else {
      setFieldError("reg-password", "err-reg-password", "");
    }

    // 5. Validate Confirm Password
    if (confirmPass === "") {
      setFieldError("reg-confirm", "err-reg-confirm", "Please confirm your password.");
      isValid = false;
    } else if (confirmPass !== password) {
      setFieldError("reg-confirm", "err-reg-confirm", "Passwords do not match.");
      isValid = false;
    } else {
      setFieldError("reg-confirm", "err-reg-confirm", "");
    }

    // 6. Validate Terms Checkbox
    if (!agreed) {
      setFieldError(null, "err-reg-terms", "You must agree to the Terms of Service.");
      isValid = false;
    } else {
      setFieldError(null, "err-reg-terms", "");
    }

    if (!isValid) return;

    const newUser = {
      id: Date.now(),
      name,
      email,
      phone,
      address: "Not updated yet",
      password,
      createdAt: new Date().toLocaleDateString("en-GB")
    };
    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser, true);

    alertBox.className = "alert-box success";
    alertBox.textContent = "Registration successful! Redirecting to your Profile...";
    showToast("Welcome " + name + " to Tei's Instrument!");

    setTimeout(() => {
      window.location.href = "profile.html";
    }, 1000);
  });
}
