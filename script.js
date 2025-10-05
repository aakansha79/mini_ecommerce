// Sample products
const products = [
  {id: 1, name: "Product 1", price: 100},
  {id: 2, name: "Product 2", price: 200},
  {id: 3, name: "Product 3", price: 300},
];

const productList = document.querySelector(".product-list");
const cartSection = document.getElementById("cart-section");
const cartItemsEl = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Display products
products.forEach(product => {
  const div = document.createElement("div");
  div.className = "product-item";
  div.innerHTML = `
    <h3>${product.name}</h3>
    <p>₹${product.price}</p>
    <button onclick="addToCart(${product.id})">Add to Cart</button>
  `;
  productList.appendChild(div);
});

// Add to cart
function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Update cart count
function updateCartCount() {
  cartCount.textContent = cart.length;
}
updateCartCount();

// Show cart
document.getElementById("cart-btn").onclick = () => {
  cartSection.style.display = "block";
  renderCart();
};

// Render cart items
function renderCart() {
  cartItemsEl.innerHTML = "";
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price}`;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.onclick = () => removeFromCart(index);
    li.appendChild(removeBtn);
    cartItemsEl.appendChild(li);
  });
}

// Remove from cart
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

// Checkout
document.getElementById("checkout-btn").onclick = () => {
  if(cart.length === 0) {
    alert("Cart is empty!");
    return;
  }
  alert("Checkout successful! Total: ₹" + cart.reduce((a,b)=>a+b.price,0));
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
};

// Login/Register
const users = JSON.parse(localStorage.getItem("users")) || [];
document.getElementById("login-btn").onclick = () => {
  document.getElementById("login-section").style.display = "block";
};

document.getElementById("login-register-btn").onclick = () => {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if(!username || !password) {
    document.getElementById("login-msg").textContent = "Enter username & password";
    return;
  }

  const existingUser = users.find(u => u.username === username);
  if(existingUser) {
    if(existingUser.password === password) {
      document.getElementById("login-msg").textContent = "Login successful!";
    } else {
      document.getElementById("login-msg").textContent = "Wrong password!";
    }
  } else {
    users.push({username, password});
    localStorage.setItem("users", JSON.stringify(users));
    document.getElementById("login-msg").textContent = "Registered & logged in!";
  }
};
