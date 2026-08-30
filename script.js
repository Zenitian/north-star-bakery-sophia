// Product categories offered by North Star Bakery.
const products = ["Breads", "Pastries", "Cakes"];
const favoriteSelect = document.getElementById("favorite-product");
const requestForm = document.getElementById("request-form");

function saveFavorite() {
  const favorite = favoriteSelect.value;
  localStorage.setItem("bakeryFavorite", favorite);
  document.getElementById("favorite-message").textContent = "Favorite saved: " + favorite;
}

function loadFavorite() {
  const favorite = localStorage.getItem("bakeryFavorite");
  if (products.includes(favorite)) {
    favoriteSelect.value = favorite;
    document.getElementById("favorite-message").textContent = "Welcome back! Your favorite: " + favorite;
  }
}

function setupFavorites() {
  for (const product of products) {
    const option = document.createElement("option");
    option.value = product;
    option.textContent = product;
    favoriteSelect.appendChild(option);
  }
  document.getElementById("save-favorite").addEventListener("click", saveFavorite);
  loadFavorite();
}

function validateForm(event) {
  // This student website has no server to receive requests.
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const nameValid = name.length >= 2;
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  document.getElementById("name-error").textContent = nameValid ? "" : "Please enter a name with at least 2 characters.";
  document.getElementById("email-error").textContent = emailValid ? "" : "Please enter a valid email address.";
  document.getElementById("form-message").textContent = "";
  if (!nameValid || !emailValid) {
    return;
  }
  // Keep the original required date, request type, and item details checks.
  if (requestForm.reportValidity()) {
    document.getElementById("form-message").textContent = "Your entries are valid. This demo does not send requests.";
  }
}

if (favoriteSelect) {
  setupFavorites();
}
if (requestForm) {
  // Let JavaScript show both nearby messages before checking other fields.
  requestForm.noValidate = true;
  requestForm.addEventListener("submit", validateForm);
}
