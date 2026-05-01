// Toggle password visibility
const togglePass = document.getElementById("togglePass");
const passInput = document.getElementById("password");
togglePass.addEventListener("click", () => {
  const isText = passInput.type === "text";
  passInput.type = isText ? "password" : "text";
  togglePass.textContent = isText ? "" : "";
});

// Modal functions
function openModal(id) {
  document.getElementById(id).classList.add("active");
}
function closeModal(id) {
  document.getElementById(id).classList.remove("active");
}

document
  .getElementById("btnLupaPassword")
  .addEventListener("click", () => openModal("modalLupaPassword"));
document
  .getElementById("btnDaftar")
  .addEventListener("click", () => openModal("modalDaftar"));

// Close modal on overlay click
document.querySelectorAll(".modal-overlay").forEach((overlay) => {
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) overlay.classList.remove("active");
  });
});

function sendReset() {
  const email = document.getElementById("resetEmail").value.trim();
  if (!email) {
    alert("Masukkan email terlebih dahulu!");
    return;
  }
  closeModal("modalLupaPassword");
  showLoginAlert("success", "Link reset password telah dikirim ke " + email);
}

function submitDaftar() {
  closeModal("modalDaftar");
  showLoginAlert(
    "success",
    "Permohonan pendaftaran telah dikirim. Admin akan menghubungi Anda.",
  );
}

function showLoginAlert(type, msg) {
  const el = document.getElementById("loginAlert");
  el.className = "alert alert-" + (type === "success" ? "success" : "danger");
  el.innerHTML = msg;
  el.style.display = "flex";
  setTimeout(() => {
    el.style.display = "none";
  }, 5000);
}

// Login form
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const emailVal = document.getElementById("email").value.trim();
  const passVal = document.getElementById("password").value.trim();
  let valid = true;

  // Reset errors
  document.getElementById("emailError").style.display = "none";
  document.getElementById("passError").style.display = "none";
  document.getElementById("email").classList.remove("is-error");
  document.getElementById("password").classList.remove("is-error");

  if (!emailVal) {
    document.getElementById("emailError").style.display = "block";
    document.getElementById("email").classList.add("is-error");
    valid = false;
  }
  if (!passVal) {
    document.getElementById("passError").style.display = "block";
    document.getElementById("password").classList.add("is-error");
    valid = false;
  }
  if (!valid) return;

  // Check credentials
  const btn = document.getElementById("btnLogin");
  btn.disabled = true;
  document.getElementById("btnText").textContent = "Memeriksa...";

  setTimeout(() => {
    const user = dataUsers.find(
      (u) => u.email === emailVal && u.password === passVal,
    );
    if (user) {
      localStorage.setItem("sitta_user", JSON.stringify(user));
      document.getElementById("btnText").textContent = "Berhasil!";
      btn.style.background = "linear-gradient(135deg, #16a34a, #15803d)";
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 800);
    } else {
      btn.disabled = false;
      document.getElementById("btnText").textContent = "Masuk";
      // Shake card
      document.querySelector(".login-card").classList.add("error-shake");
      setTimeout(
        () =>
          document.querySelector(".login-card").classList.remove("error-shake"),
        500,
      );
      showLoginAlert(
        "danger",
        "Email/password yang Anda masukkan salah. Silakan coba lagi.",
      );
    }
  }, 800);
});
