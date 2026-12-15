const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});
mainNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const productCards = [...document.querySelectorAll(".product-card")];
const emptyState = document.getElementById("emptyState");
function filterProducts() {
  const term = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let visible = 0;
  productCards.forEach(card => {
    const matchesTerm = card.dataset.title.toLowerCase().includes(term) || card.textContent.toLowerCase().includes(term);
    const matchesCategory = category === "All" || card.dataset.category === category;
    card.hidden = !(matchesTerm && matchesCategory);
    if (!card.hidden) visible++;
  });
  emptyState.hidden = visible > 0;
}
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
document.querySelectorAll(".category-card").forEach(button => button.addEventListener("click", () => {
  categoryFilter.value = button.dataset.category;
  filterProducts();
  document.getElementById("marketplace").scrollIntoView({behavior:"smooth"});
}));
document.querySelectorAll(".heart").forEach(button => button.addEventListener("click", () => {
  button.classList.toggle("saved");
  button.textContent = button.classList.contains("saved") ? "♥" : "♡";
  showToast(button.classList.contains("saved") ? "Saved to your favourites (demo)." : "Removed from favourites.");
}));

const productDialog = document.getElementById("productDialog");
document.querySelectorAll(".buy-link").forEach(button => button.addEventListener("click", () => {
  document.getElementById("dialogTitle").textContent = button.dataset.product;
  document.getElementById("dialogPrice").textContent = "$" + Number(button.dataset.price).toFixed(2);
  productDialog.showModal();
}));
document.getElementById("closeProduct").addEventListener("click", () => productDialog.close());
document.getElementById("demoCheckout").addEventListener("click", () => {
  productDialog.close();
  showToast("Checkout will be connected in the next development stage.");
});
const loginDialog = document.getElementById("loginDialog");
document.getElementById("loginBtn").addEventListener("click", () => loginDialog.showModal());
document.getElementById("closeLogin").addEventListener("click", () => loginDialog.close());
document.getElementById("loginInfoClose").addEventListener("click", () => loginDialog.close());
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}
document.getElementById("year").textContent = new Date().getFullYear();
