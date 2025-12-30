let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();

const products = [
  {
    id: 1,
    name: "Apple MacBook Air M2",
    category: "Laptop",
    price: 99999,
    rating: 4.8,
    brand: "Apple",
    stock: true,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  },
  {
    id: 2,
    name: "Dell G15 Gaming Laptop",
    category: "Laptop",
    price: 74999,
    rating: 4.5,
    brand: "Dell",
    stock: true,
    image: "https://images.unsplash.com/photo-1602080858428-57174f9431cf",
  },
  {
    id: 3,
    name: "Samsung Galaxy S21+ 5G",
    category: "Mobile",
    price: 45999,
    rating: 4.6,
    brand: "Samsung",
    stock: true,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf",
  },
  {
    id: 4,
    name: "iPhone 14",
    category: "Mobile",
    price: 79999,
    rating: 4.7,
    brand: "Apple",
    stock: false,
    image: "https://images.unsplash.com/photo-1678652197831-2d180705cd2c",
  },
  {
    id: 5,
    name: "Sony WH-1000XM5 Headphones",
    category: "Accessories",
    price: 29999,
    rating: 4.9,
    brand: "Sony",
    stock: true,
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90",
  },
  {
    id: 6,
    name: "Logitech MX Master 3 Mouse",
    category: "Accessories",
    price: 9999,
    rating: 4.7,
    brand: "Logitech",
    stock: true,
    image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
  },
  {
    id: 7,
    name: "HP Pavilion 15",
    category: "Laptop",
    price: 58999,
    rating: 4.3,
    brand: "HP",
    stock: true,
    image: "https://images.unsplash.com/photo-1593642634367-d91a135587b5",
  },
  {
    id: 8,
    name: "Samsung S21 Ultra 5G",
    category: "Mobile",
    price: 49999,
    rating: 4.4,
    brand: "Samsung",
    stock: true,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c",
  },
  {
    id: 9,
    name: "Boat Rockerz 450",
    category: "Accessories",
    price: 1499,
    rating: 4.1,
    brand: "Boat",
    stock: false,
    image: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46",
  },
];

const productGrid = document.getElementById("product-grid");
const searchInput = document.getElementById("search-input");
const categoryCheckboxes = document.querySelectorAll(".category-filter");
const priceRange = document.getElementById("price-range");
const priceValue = document.getElementById("price-value");
const sortSelect = document.getElementById("sort-select");

function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  if (product) {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Added " + product.name + " to cart!");
  }
}

function updateCartCount() {
  const countSpan = document.getElementById("cart-count");
  if (countSpan) countSpan.innerText = cart.length;
}

function renderProducts(items) {
  productGrid.innerHTML = "";

  if (items.length === 0) {
    productGrid.innerHTML =
      "<p style='grid-column: 1/-1; text-align: center;'>No products found.</p>";
    return;
  }

  items.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";

    card.innerHTML = `
            <div class="card-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="card-details">
                <span class="category">${product.category}</span>
                <h4 class="title">${product.name}</h4>
                <div class="rating">
                    <span class="fa fa-star checked"></span> ${product.rating} 
                    <span style="color: #ccc; font-size: 0.8rem;">(${
                      product.stock ? "In Stock" : "Out of Stock"
                    })</span>
                </div>
                <div class="price">&#8377;${product.price.toLocaleString(
                  "en-IN"
                )}</div>
                
                <button class="add-btn" onclick="addToCart(${product.id})" 
                    ${
                      !product.stock
                        ? 'disabled style="background-color:#ccc; cursor:not-allowed;"'
                        : ""
                    }>
                    ${product.stock ? "Add to Cart" : "Sold Out"}
                </button>
            </div>
        `;
    productGrid.appendChild(card);
  });

  document.getElementById(
    "product-count"
  ).innerText = `Showing ${items.length} products`;
}

function filterAndSortProducts() {
  let filtered = products;
  const searchTerm = searchInput.value.toLowerCase();
  filtered = filtered.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm) ||
      p.brand.toLowerCase().includes(searchTerm)
  );

  const checkedCategories = Array.from(categoryCheckboxes)
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);
  if (checkedCategories.length > 0) {
    filtered = filtered.filter((p) => checkedCategories.includes(p.category));
  }

  const maxPrice = parseInt(priceRange.value);
  filtered = filtered.filter((p) => p.price <= maxPrice);
  priceValue.innerText = maxPrice.toLocaleString("en-IN");

  const sortBy = sortSelect.value;
  if (sortBy === "low-high") filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === "high-low") filtered.sort((a, b) => b.price - a.price);
  else if (sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);

  renderProducts(filtered);
}

searchInput.addEventListener("input", filterAndSortProducts);
categoryCheckboxes.forEach((cb) =>
  cb.addEventListener("change", filterAndSortProducts)
);
priceRange.addEventListener("input", filterAndSortProducts);
sortSelect.addEventListener("change", filterAndSortProducts);

renderProducts(products);
