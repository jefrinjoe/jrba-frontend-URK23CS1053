// AI-assisted (Claude), checked by me
const productGrid = document.getElementById("product-grid");
const statusMessage = document.getElementById("status");
const resultCount = document.getElementById("result-count");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll("#filter-buttons button");

let allProducts = [];
let selectedCategory = "All";

// AI-assisted (Claude), checked by me
function formatPrice(price) {
  return price.toLocaleString("en-IN", { style: "currency", currency: "INR" });
}

// AI-assisted (Claude), checked by me
function createElementWithText(tag, className, text) {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// AI-assisted (Claude), checked by me
function createCard(product) {
  const card = document.createElement("article");
  card.className = "product-card";

  const image = document.createElement("img");
  image.src = "https://placehold.co/300x200?text=" + product.id;
  image.alt = product.name;

  const name = createElementWithText("h3", "product-name", product.name);
  const category = createElementWithText("p", "category", product.category);
  const price = createElementWithText("p", "price", formatPrice(product.price));
  card.append(image, name, category, price);

  const button = createElementWithText("button", "add-button", "Add to cart");
  button.type = "button";
  button.addEventListener("click", function () {
    addToCart(product);
  });

  if (!product.inStock) {
    card.append(createElementWithText("p", "stock-label", "Out of stock"));
    button.disabled = true;
  }

  card.append(button);
  return card;
}

// AI-assisted (Claude), checked by me
function showProducts(products) {
  productGrid.innerHTML = "";

  if (products.length === 0) {
    productGrid.append(
      createElementWithText("p", "no-match", "No products match your search.")
    );
  }

  for (const product of products) {
    productGrid.append(createCard(product));
  }

  resultCount.textContent =
    "Showing " + products.length + " of " + allProducts.length + " products";
}

// AI-assisted (Claude), checked by me
function applyFilters() {
  if (allProducts.length === 0) {
    return;
  }

  const searchText = searchInput.value.trim().toLowerCase();

  const matches = allProducts.filter(function (product) {
    const categoryMatches =
      selectedCategory === "All" || product.category === selectedCategory;
    const nameMatches = product.name.toLowerCase().includes(searchText);
    return categoryMatches && nameMatches;
  });

  showProducts(matches);
}

// AI-assisted (Claude), checked by me
function selectCategory(category) {
  selectedCategory = category;
  for (const button of filterButtons) {
    const isSelected = button.textContent === category;
    button.setAttribute("aria-pressed", isSelected ? "true" : "false");
  }
  applyFilters();
}

// AI-assisted (Claude), checked by me
async function loadProducts() {
  statusMessage.textContent = "Loading products…";
  try {
    const response = await fetch("data/products.json");
    if (!response.ok) {
      throw new Error("File not loaded: " + response.status);
    }
    allProducts = await response.json();
    statusMessage.textContent = "";
    applyFilters();
  } catch (error) {
    console.error(error);
    statusMessage.textContent = "Sorry, products could not be loaded. Please refresh.";
  }
}

// AI-assisted (Claude), checked by me
searchInput.addEventListener("input", applyFilters);

for (const button of filterButtons) {
  button.addEventListener("click", function () {
    selectCategory(button.textContent);
  });
}

selectCategory("All");
loadProducts();