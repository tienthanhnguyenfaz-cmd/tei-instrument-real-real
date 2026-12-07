// =========================================================
// CONTACT.JS - CONSULTATION CONTACT FORM (contact.html)
// =========================================================

function initContactPage() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("ct-name").value.trim();
    const email = document.getElementById("ct-email").value.trim();
    const msg = document.getElementById("ct-msg").value.trim();

    let valid = true;
    setFieldError("ct-name", "err-ct-name", name.length < 2 ? "Please enter your full name." : "");
    if (name.length < 2) valid = false;

    setFieldError("ct-email", "err-ct-email", !EMAIL_REGEX.test(email) ? "Please enter a valid email address." : "");
    if (!EMAIL_REGEX.test(email)) valid = false;

    setFieldError("ct-msg", "err-ct-msg", msg.length < 10 ? "Message must be at least 10 characters." : "");
    if (msg.length < 10) valid = false;

    if (!valid) return;

    form.reset();
    resetFormStyles(form);
    showToast("Message sent successfully! Our team will respond shortly.");
  });
}
