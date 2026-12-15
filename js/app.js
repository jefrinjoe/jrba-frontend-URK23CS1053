// AI-assisted (Claude), checked by me
const productGrid = document.getElementById("product-grid");
const statusMessage = document.getElementById("status");
const resultCount = document.getElementById("result-count");

let allProducts = [];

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
  for (const product of products) {
    productGrid.append(createCard(product));
  }
  resultCount.textContent =
    "Showing " + products.length + " of " + allProducts.length + " products";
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
    showProducts(allProducts);
  } catch (error) {
    console.error(error);
    statusMessage.textContent = "Sorry, products could not be loaded. Please refresh.";
  }
}

loadProducts();