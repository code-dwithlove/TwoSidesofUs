// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Run after DOM loads
document.addEventListener("DOMContentLoaded", () => {

  // Observe animated elements
  document
    .querySelectorAll(".fade-in, .scale-in")
    .forEach(el => observer.observe(el));

  // Close modal on outside click
  const modal = document.getElementById("orderModal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target.id === "orderModal") {
        closeModal();
      }
    });
  }
});

// Modal functions
function openModal() {
  const modal = document.getElementById("orderModal");
  if (!modal) return;

  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("orderModal");
  if (!modal) return;

  modal.classList.remove("active");
  document.body.style.overflow = "auto";
}

// Close modal with ESC key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeModal();
  }
});

let paymentMethod = "esewa";

const esewaBox = document.getElementById("esewaBox");
const khaltiBox = document.getElementById("khaltiBox");
const btnEsewa = document.getElementById("btn-esewa");
const btnKhalti = document.getElementById("btn-khalti");

function setMethod(method) {
  paymentMethod = method;
  if (method === "esewa") {
    esewaBox.classList.remove("hidden");
    khaltiBox.classList.add("hidden");
    btnEsewa.classList.add("bg-green-100");
    btnKhalti.classList.remove("bg-purple-100");
  } else {
    khaltiBox.classList.remove("hidden");
    esewaBox.classList.add("hidden");
    btnKhalti.classList.add("bg-purple-100");
    btnEsewa.classList.remove("bg-green-100");
  }
}

const fileInput = document.getElementById("fileInput");
const preview = document.getElementById("preview");
const uploadText = document.getElementById("uploadText");

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    alert("File too large (max 5MB)");
    return;
  }
  preview.src = URL.createObjectURL(file);
  preview.classList.remove("hidden");
  uploadText.innerText = "Click to change image";
});

document.getElementById("checkoutForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.querySelector("input[type='email']").value;
  const file = fileInput.files[0];

  if (!email) {
    alert("Please enter your email");
    return;
  }

  if (!file) {
    alert("Please upload payment screenshot");
    return;
  }

  const reader = new FileReader();

  reader.onload = function () {
    const base64Data = reader.result.split(",")[1];

    fetch("https://script.google.com/macros/s/AKfycbwOpANgK0L0VXnAW0Wdht8xdePt0dUHKA-qvlkv8dcnR-65rMpYPB1uTSFd6Zchkr3U/exec", {
      method: "POST",
      body: new URLSearchParams({
        email: email,
        paymentMethod: paymentMethod,
        screenshot: base64Data,
        mimeType: file.type
      })
    })
      .then(() => {
        document.getElementById("checkoutPage").classList.add("hidden");
        document.getElementById("successPage").classList.remove("hidden");
      })
      .catch(() => {
        alert("Submission failed. Please try again.");
      });
  };

  reader.readAsDataURL(file);
});
