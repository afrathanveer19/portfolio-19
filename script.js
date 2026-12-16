
// Display current year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Profile photo upload
const profileUpload = document.getElementById("profileUpload");
const profilePreview = document.getElementById("profilePreview");

profileUpload.addEventListener("change", function () {
  const file = this.files[0];

  if (file && file.type.startsWith("image/")) {
    profilePreview.src = URL.createObjectURL(file);
  }
});

// Certificate image upload
const certificateUpload =
  document.getElementById("certificateUpload");

const certificateGrid =
  document.getElementById("certificateGrid");

certificateUpload.addEventListener("change", function () {
  const files = Array.from(this.files);

  files.forEach(file => {
    if (!file.type.startsWith("image/")) return;

    const card = document.createElement("div");
    card.className = "certificate-card";

    const image = document.createElement("img");
    image.src = URL.createObjectURL(file);
    image.alt = file.name;

    const title = document.createElement("p");
    title.textContent = file.name;

    card.appendChild(image);
    card.appendChild(title);

    certificateGrid.appendChild(card);
  });

  // Allow selecting the same image again if needed
  this.value = "";
});

console.log("Portfolio Website Loaded Successfully!");
