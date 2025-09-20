// ---------------------- Cart Setup ----------------------
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Elements
const cartIcon = document.getElementById("cart-icon");
const cartSidebar = document.getElementById("cart-sidebar");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsList = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const cartCountEl = document.getElementById("cart-count");
const clearCartBtn = document.getElementById("clear-cart");
const checkoutBtn = document.getElementById("checkout-btn");

// Payment modal elements
const paymentModal = document.getElementById("payment-modal");
const closePaymentBtn = document.getElementById("close-payment");
const paymentForm = document.getElementById("payment-form");

// ---------------------- Search ----------------------
const searchInput = document.getElementById("search-input");

searchInput.addEventListener("keyup", () => {
  const searchTerm = searchInput.value.toLowerCase();
  document.querySelectorAll(".product-card").forEach((card) => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = title.includes(searchTerm) ? "block" : "none";
  });
});

// ---------------------- Refresh Cart UI ----------------------
function refreshCartUI() {
  cartItemsList.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;

    const li = document.createElement("li");
    li.textContent = `${item.title} (x${item.quantity}) - ₹${item.price * item.quantity}`;

    // Optional: add remove single item button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.style.marginLeft = "10px";
    removeBtn.addEventListener("click", () => {
      removeItem(item.id);
    });

    li.appendChild(removeBtn);
    cartItemsList.appendChild(li);
  });

  cartTotalEl.textContent = total;
  cartCountEl.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);

  localStorage.setItem("cart", JSON.stringify(cart));
}

// ---------------------- Add to Cart ----------------------
document.querySelectorAll(".add-to-cart").forEach((btn) => {
  btn.addEventListener("click", () => {
    const id = btn.getAttribute("data-id");
    const title = btn.getAttribute("data-title");
    const price = parseInt(btn.getAttribute("data-price"));

    const existingItem = cart.find((item) => item.id === id);
    if (existingItem) {
      existingItem.quantity++;
    } else {
      cart.push({ id, title, price, quantity: 1 });
    }

    refreshCartUI();
  });
});

// ---------------------- Remove Single Item ----------------------
function removeItem(id) {
  cart = cart.filter((item) => item.id !== id);
  refreshCartUI();
}

// ---------------------- Cart Sidebar ----------------------
cartIcon.addEventListener("click", () => {
  cartSidebar.classList.add("active");
});

closeCartBtn.addEventListener("click", () => {
  cartSidebar.classList.remove("active");
});

// ---------------------- Clear Cart ----------------------
clearCartBtn.addEventListener("click", () => {
  cart = [];
  refreshCartUI();
});

// ---------------------- Checkout ----------------------
checkoutBtn.addEventListener("click", () => {
  paymentModal.classList.add("active");
});

closePaymentBtn.addEventListener("click", () => {
  paymentModal.classList.remove("active");
});

// ---------------------- Payment Form ----------------------
paymentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Payment Successful!");
  cart = [];
  refreshCartUI();
  paymentModal.classList.remove("active");
  cartSidebar.classList.remove("active");
});

// ---------------------- On Page Load ----------------------
refreshCartUI();

