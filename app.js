
const products = [
  {id:1,name:"Tomatoes",price:30,emoji:"🍅"},
  {id:2,name:"Potatoes",price:28,emoji:"🥔"},
  {id:3,name:"Carrots",price:40,emoji:"🥕"},
  {id:4,name:"Apples",price:120,emoji:"🍎"},
  {id:5,name:"Bananas",price:50,emoji:"🍌"},
  {id:6,name:"Mangoes",price:90,emoji:"🥭"},
  {id:7,name:"Milk",price:30,emoji:"🥛"},
  {id:8,name:"Rice",price:70,emoji:"🍚"}
];

let cart = [];
let orders = JSON.parse(localStorage.getItem("orders") || "[]");
let customer = JSON.parse(localStorage.getItem("customer") || "null");

function showProducts() {
  document.getElementById("products").innerHTML =
    products.map(p => `
      <div class="product">
        <div class="emoji">${p.emoji}</div>
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `).join("");
}

function addToCart(id) {
  const p = products.find(x => x.id === id);
  cart.push(p);
  updateCart();
  alert(p.name + " added to cart!");
}

function updateCart() {
  document.getElementById("cartCount").innerText = cart.length;
}

function showCart() {
  let total = cart.reduce((sum,p) => sum + p.price,0);

  document.getElementById("content").innerHTML = `
    <h2>Shopping Cart</h2>
    ${cart.map(p => `<p>${p.emoji} ${p.name} - ₹${p.price}</p>`).join("")}
    <h3>Total: ₹${total}</h3>
    <button class="primary" onclick="checkout()">Checkout</button>
  `;
}

function showLogin() {
  document.getElementById("content").innerHTML = `
    <h2>Customer Login</h2>
    <input id="name" placeholder="Enter your name">
    <input id="phone" placeholder="10-digit mobile number">
    <button class="primary" onclick="login()">Login</button>
  `;
}

function login() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  if (!name || !/^[0-9]{10}$/.test(phone)) {
    alert("Enter your name and valid mobile number.");
    return;
  }

  customer = {name,phone};
  localStorage.setItem("customer",JSON.stringify(customer));
  alert("Login successful!");
  showHome();
}

function checkout() {
  if (!customer) {
    alert("Please login first.");
    showLogin();
    return;
  }

  if (!cart.length) {
    alert("Your cart is empty.");
    return;
  }

  document.getElementById("content").innerHTML = `
    <h2>Delivery Details</h2>
    <p>Customer: ${customer.name}</p>
    <textarea id="address" placeholder="Enter delivery address"></textarea>
    <button class="primary" onclick="placeOrder()">Place Demo Order</button>
  `;
}

function placeOrder() {
  const address = document.getElementById("address").value;

  if (!address.trim()) {
    alert("Please enter delivery address.");
    return;
  }

  const order = {
    id: "GB" + Date.now(),
    name: customer.name,
    phone: customer.phone,
    address,
    items: [...cart],
    total: cart.reduce((sum,p) => sum+p.price,0),
    status: "Order Placed"
  };

  orders.push(order);
  localStorage.setItem("orders",JSON.stringify(orders));

  cart = [];
  updateCart();

  document.getElementById("content").innerHTML = `
    <h2>🎉 Order Placed Successfully!</h2>
    <p>Order ID: ${order.id}</p>
    <p>Total: ₹${order.total}</p>
    <p>Your groceries are on the way!</p>
  `;
}

function showAdmin() {
  document.getElementById("content").innerHTML = `
    <h2>Admin Dashboard</h2>
    <h3>Total Orders: ${orders.length}</h3>
    ${orders.map(o => `
      <div class="product">
        <p>Order ID: ${o.id}</p>
        <p>Customer: ${o.name}</p>
        <p>Amount: ₹${o.total}</p>
        <p>Status: ${o.status}</p>
        <select onchange="changeStatus('${o.id}',this.value)">
          <option>Order Placed</option>
          <option>Confirmed</option>
          <option>Out for Delivery</option>
          <option>Delivered</option>
        </select>
      </div>
    `).join("")}
  `;
}

function changeStatus(id,status) {
  const order = orders.find(o => o.id === id);
  if (order) {
    order.status = status;
    localStorage.setItem("orders",JSON.stringify(orders));
    alert("Order status updated!");
  }
}

function showHome() {
  document.getElementById("content").innerHTML = "";
  showProducts();
}

showHome();
